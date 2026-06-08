const PlanRepo = require('../../../../../app/repos/PlanRepo')
const PaymentTransactionRepo = require('../../../../../app/repos/PaymentTransactionRepo')
const CustomerRepo = require('../../../../../app/repos/CustomerRepo')
const AffiliateRepo = require('../../../../../app/repos/AffiliateRepo')

const { VAT_PERCENTAGE } = require('../../../../../app/utility/constants/app_constants')
const { PAYMENT_STATUS } = require('../../../../../app/utility/constants/payment_constants')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')
const { createCheckoutSession } = require('../../../../../core/utility/helpers/stripe_helper')
const { logInfo, logError } = require('../../../../../core/utility/log_utility')

const validate = ({ affiliateId, phoneNumber, planId }) => {
  if (!affiliateId || !isValidObjectID(affiliateId)) {
    throwValidationError('Valid Affiliate ID is required')
  }
  if (!planId || !isValidObjectID(planId)) {
    throwValidationError('Valid Plan ID is required')
  }
  if (!phoneNumber) {
    throwValidationError('Customer WhatsApp Number is required')
  }
}

module.exports = async params => {
  const { affiliateId, phoneNumber, planId, successUrl, cancelUrl } = params

  validate({ affiliateId, phoneNumber, planId })

  // 1. Fetch data
  const plan = await PlanRepo.findOneData({ deleted: false, _id: planId })
  if (!plan) {
    throwValidationError('Plan not found or is inactive')
  }

  const affiliate = await AffiliateRepo.findOneData({ deleted: false, _id: affiliateId })
  if (!affiliate) {
    throwValidationError('Affiliate not found')
  }

  const customer = await CustomerRepo.findOneData({ deleted: false, phoneNumber })
  if (!customer) {
    throwValidationError('Customer not found with this WhatsApp number')
  }

  // 2. Calculate amounts (Affiliate price logic)
  const affiliatePlanAmount = Number(plan.affiliateAmount.toFixed(2))
  const vatAmount = Number(((affiliatePlanAmount * VAT_PERCENTAGE) / 100).toFixed(2))
  const totalAmount = Number((affiliatePlanAmount + vatAmount).toFixed(2))

  // Stripe expects amount in fils (smallest unit for AED)
  const stripeAmount = Math.round(totalAmount * 100)

  // 3. Create Payment record in PENDING state
  const payment = PaymentTransactionRepo.createNew({
    customer: customer._id,
    affiliate: affiliateId,
    plan: planId,
    planName: plan.name,
    amount: affiliatePlanAmount, // For affiliates, 'amount' is their discounted price
    vatPercentage: VAT_PERCENTAGE,
    vatAmount,
    totalAmount,
    currency: 'aed',
    stripeSessionId: 'pending',
    paymentStatus: PAYMENT_STATUS.PENDING,
    customerEmail: customer.email,
    customerPhone: phoneNumber || customer.phoneNumber
  })

  await payment.save()

  logInfo(
    `[PAYMENT-AFFILIATE] Payment record created | paymentId: ${payment._id} | affiliateId: ${affiliateId} | customerId: ${customer._id} | totalAmount: ${totalAmount}`
  )

  // 4. Create Stripe Checkout Session
  try {
    const baseUrl = process.env.BASEURL
    const resolvedSuccessUrl =
      successUrl || `${baseUrl}/affiliate/payment/success?session_id={CHECKOUT_SESSION_ID}`
    const resolvedCancelUrl =
      cancelUrl || `${baseUrl}/affiliate/payment/cancel?session_id={CHECKOUT_SESSION_ID}`

    const session = await createCheckoutSession({
      lineItems: [
        {
          price_data: {
            currency: 'aed',
            product_data: {
              name: `${plan.name} (For ${customer.fullName})`,
              description: `Raha Plan Purchase by Affiliate for Customer ${phoneNumber}`
            },
            unit_amount: stripeAmount
          },
          quantity: 1
        }
      ],
      successUrl: resolvedSuccessUrl,
      cancelUrl: resolvedCancelUrl,
      mode: 'payment',
      metadata: {
        affiliateId: affiliateId.toString(),
        customerId: customer._id.toString(),
        planId: planId.toString(),
        paymentId: payment._id.toString(),
        phoneNumber: (phoneNumber || customer.phoneNumber || '').toString(),
        purchaseType: 'AFFILIATE_BUY_FOR_CUSTOMER'
      },
      customerEmail: customer.email
    })

    // 5. Update payment with actual Stripe session ID
    payment.stripeSessionId = session.id
    await payment.save()

    logInfo(
      `[PAYMENT-AFFILIATE] Stripe checkout session created | paymentId: ${payment._id} | sessionId: ${session.id}`
    )

    return {
      success: true,
      message: 'Checkout session created',
      data: {
        paymentId: payment._id,
        sessionId: session.id,
        checkoutUrl: session.url,
        amount: affiliatePlanAmount,
        vatAmount,
        totalAmount,
        currency: 'AED'
      }
    }
  } catch (error) {
    payment.paymentStatus = PAYMENT_STATUS.FAILED
    payment.failureReason = error.message
    await payment.save()

    logError(
      `[PAYMENT-AFFILIATE] Stripe session creation failed | paymentId: ${payment._id} | error: ${error.message}`
    )

    throwValidationError('Unable to initiate payment. Please try again later.')
  }
}
