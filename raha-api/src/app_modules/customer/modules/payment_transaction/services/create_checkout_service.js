const PlanRepo = require('../../../../../app/repos/PlanRepo')
const PaymentTransactionRepo = require('../../../../../app/repos/PaymentTransactionRepo')
const CustomerRepo = require('../../../../../app/repos/CustomerRepo')

const { VAT_PERCENTAGE } = require('../../../../../app/utility/constants/app_constants')
const { PAYMENT_STATUS } = require('../../../../../app/utility/constants/payment_constants')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')
const { createCheckoutSession } = require('../../../../../core/utility/helpers/stripe_helper')
const { logInfo, logError } = require('../../../../../core/utility/log_utility')

const validate = ({ customerId, planId }) => {
  if (!customerId || !isValidObjectID(customerId)) {
    throwValidationError('Valid Customer ID is required')
  }
  if (!planId || !isValidObjectID(planId)) {
    throwValidationError('Valid Plan ID is required')
  }
}

module.exports = async params => {
  const { customerId, planId, successUrl, cancelUrl, phoneNumber } = params

  validate({ customerId, planId })

  // 1. Fetch plan and customer
  const plan = await PlanRepo.findOneData({ deleted: false, _id: planId })
  if (!plan) {
    throwValidationError('Plan not found or is inactive')
  }

  const customer = await CustomerRepo.findOneData({ deleted: false, _id: customerId })
  if (!customer) {
    throwValidationError('Customer not found')
  }

  // 2. Calculate amounts
  const planAmount = plan.amount
  const vatAmount = (planAmount * VAT_PERCENTAGE) / 100
  const totalAmount = planAmount + vatAmount

  // Stripe expects amount in smallest currency unit (fils for AED)
  const stripeAmount = Math.round(totalAmount * 100)

  // 3. Create Payment record in PENDING state
  const payment = PaymentTransactionRepo.createNew({
    customer: customerId,
    plan: planId,
    planName: plan.name,
    amount: planAmount,
    vatPercentage: VAT_PERCENTAGE,
    vatAmount,
    totalAmount,
    currency: 'aed',
    stripeSessionId: 'pending', // Will update after session creation
    paymentStatus: PAYMENT_STATUS.PENDING,
    customerEmail: customer.email,
    customerPhone: phoneNumber || customer.phoneNumber
  })

  await payment.save()

  logInfo(
    `[PAYMENT] Payment record created | paymentId: ${payment._id} | customerId: ${customerId} | planId: ${planId} | totalAmount: ${totalAmount}`
  )

  // 4. Create Stripe Checkout Session
  try {
    const baseUrl = process.env.BASEURL
    const resolvedSuccessUrl =
      successUrl || `${baseUrl}/payment/success?session_id={CHECKOUT_SESSION_ID}`
    const resolvedCancelUrl =
      cancelUrl || `${baseUrl}/payment/cancel?session_id={CHECKOUT_SESSION_ID}`

    const session = await createCheckoutSession({
      lineItems: [
        {
          price_data: {
            currency: 'aed',
            product_data: {
              name: plan.name,
              description: `Raha Plan - ${plan.name}`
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
        customerId: customerId.toString(),
        planId: planId.toString(),
        paymentId: payment._id.toString(),
        phoneNumber: (phoneNumber || customer.phoneNumber || '').toString()
      },
      customerEmail: customer.email
    })

    // 5. Update payment with actual Stripe session ID
    payment.stripeSessionId = session.id
    await payment.save()

    logInfo(
      `[PAYMENT] Stripe checkout session created | paymentId: ${payment._id} | sessionId: ${session.id} | checkoutUrl: ${session.url}`
    )

    return {
      success: true,
      message: 'Checkout session created',
      data: {
        paymentId: payment._id,
        sessionId: session.id,
        checkoutUrl: session.url,
        amount: planAmount,
        vatAmount,
        totalAmount,
        currency: 'AED'
      }
    }
  } catch (error) {
    // If Stripe session creation fails, mark payment as FAILED
    payment.paymentStatus = PAYMENT_STATUS.FAILED
    payment.failureReason = error.message
    await payment.save()

    logError(
      `[PAYMENT] Stripe session creation failed | paymentId: ${payment._id} | error: ${error.message}`
    )

    throwValidationError('Unable to initiate payment. Please try again later.')
  }
}
