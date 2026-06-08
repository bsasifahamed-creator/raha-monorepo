const PaymentTransactionRepo = require('../../../app/repos/PaymentTransactionRepo')
const PlanRepo = require('../../../app/repos/PlanRepo')
const PlanPurchaseRepo = require('../../../app/repos/PlanPurchaseRepo')
const CustomerRepo = require('../../../app/repos/CustomerRepo')
const { FRONTEND_URL, AWS_S3 } = require('../../../config/app_config')

const { PAYMENT_STATUS } = require('../../../app/utility/constants/payment_constants')
const { VAT_PERCENTAGE } = require('../../../app/utility/constants/app_constants')
const { logInfo, logError } = require('../../../core/utility/log_utility')

module.exports = async session => {
  const { id: sessionId, payment_intent: paymentIntentId, metadata } = session
  const { customerId, planId, paymentId, affiliateId, purchaseType } = metadata || {}

  logInfo(
    `[PAYMENT] Processing checkout.session.completed | sessionId: ${sessionId} | customerId: ${customerId} | planId: ${planId} | affiliateId: ${affiliateId}`
  )

  // 1. Find the payment record
  const payment = await PaymentTransactionRepo.findOneData({ _id: paymentId, deleted: false })
  if (!payment) {
    logError(
      `[PAYMENT] Payment record not found | paymentId: ${paymentId} | sessionId: ${sessionId}`
    )
    return
  }

  // Idempotency check: skip if already completed
  if (payment.paymentStatus === PAYMENT_STATUS.PAID) {
    logInfo(`[PAYMENT] Payment already completed, skipping | paymentId: ${paymentId}`)
    return
  }

  // 2. Update payment to COMPLETED
  const paymentIntentStr =
    typeof paymentIntentId === 'object' ? paymentIntentId.id : paymentIntentId

  payment.paymentStatus = PAYMENT_STATUS.PAID
  payment.stripePaymentId = paymentIntentStr
  if (affiliateId) payment.affiliate = affiliateId
  await payment.save()

  logInfo(
    `[PAYMENT] Payment marked as COMPLETED | paymentId: ${paymentId} | stripePaymentId: ${paymentIntentStr}`
  )

  // 3. Create PlanPurchase
  const plan = await PlanRepo.findOneData({ deleted: false, _id: planId })
  if (!plan) {
    logError(`[PAYMENT] Plan not found for purchase creation | planId: ${planId}`)
    return
  }

  const now = new Date()
  const startDate = new Date(now.toISOString())
  const endDate = new Date(startDate)
  endDate.setUTCFullYear(endDate.getUTCFullYear() + 1)

  // Supersede any currently active plan
  await PlanPurchaseRepo.updateMany(
    {
      customer: customerId,
      isSuperseded: false,
      endDate: { $gte: new Date() }
    },
    { $set: { isSuperseded: true } }
  )

  const roundTo2 = num => Number(num.toFixed(2))

  let planAmount = roundTo2(plan.amount)
  let vatAmount = roundTo2((planAmount * VAT_PERCENTAGE) / 100)
  let totalPaid = roundTo2(planAmount + vatAmount)
  let platformRevenue = planAmount
  let affiliateRevenue = 0
  let affiliatePlanAmount = 0

  // If affiliate is buying for customer, use affiliate pricing logic
  if (affiliateId || purchaseType === 'AFFILIATE_BUY_FOR_CUSTOMER') {
    affiliatePlanAmount = roundTo2(plan.affiliateAmount)
    vatAmount = roundTo2((affiliatePlanAmount * VAT_PERCENTAGE) / 100)
    totalPaid = roundTo2(affiliatePlanAmount + vatAmount)
    platformRevenue = affiliatePlanAmount
    affiliateRevenue = roundTo2(planAmount - affiliatePlanAmount)
  }

  const planPurchase = await PlanPurchaseRepo.createNew({
    customer: customerId,
    plan: planId,
    planName: plan.name,
    planAmount,
    startDate,
    endDate,
    vatPercentage: VAT_PERCENTAGE,
    vatAmount,
    totalPaid,
    affiliate: affiliateId || null,
    affiliatePlanAmount: affiliatePlanAmount || null,
    affiliateRevenue: affiliateRevenue || 0,
    platformRevenue,
    orderId: paymentIntentStr,
    paymentStatus: PAYMENT_STATUS.PAID
  })

  await planPurchase.save()

  // Link the plan purchase to the payment
  payment.planPurchase = planPurchase._id
  await payment.save()

  // 4. Generate and upload plan card
  let cardImageUrl = null
  let cardBuffer
  let cardImage = 'Zenith.png' // Default fallback
  const lowerName = plan.name.toLowerCase()
  if (lowerName.includes('core')) cardImage = 'Core.png'
  else if (lowerName.includes('pulse')) cardImage = 'Pulse.png'
  else if (lowerName.includes('zenith')) cardImage = 'Zenith.png'

  try {
    const CardGenerator = require('../../../app/utility/card_generator_utility')
    const { uploadFile } = require('../../../core/utility/helpers/s3_helper')
    const customer = await CustomerRepo.getDataById(customerId)

    if (customer) {
      logInfo(
        `[PAYMENT] Generating plan card for customer: ${customer.fullName} | plan: ${plan.name}`
      )

      try {
        cardBuffer = await CardGenerator.generateCard({
          customerName: customer.fullName || 'Customer',
          qrData: customerId,
          templateType: plan.name,
          expiryDate: endDate.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
          })
        })
        logInfo(`[PAYMENT] Plan card generated successfully`)
      } catch (genError) {
        logError(`[PAYMENT] Card Generation Failed | error: ${genError.message}`)
        throw genError
      }

      try {
        const fileName = `cards/${customerId}_${Date.now()}.png`
        cardImageUrl = await uploadFile(cardBuffer, fileName, 'image/png')
        logInfo(`[PAYMENT] Plan card uploaded: ${cardImageUrl}`)
      } catch (uploadError) {
        logError(`[PAYMENT] Card Upload to R2 Failed | error: ${uploadError.message}`)
        throw uploadError
      }
    }
  } catch (cardError) {
    // Already logged in internal try-catch
  }

  // 5. Update customer's active plan
  const updatedCustomer = await CustomerRepo.findByIdAndUpdate(
    customerId,
    {
      activePlan: {
        name: plan.name,
        plan: planId,
        startDate,
        endDate,
        cardImageUrl
      }
    },
    { new: true }
  )

  logInfo(
    `[PAYMENT] Plan purchase created & customer updated | customerId: ${customerId} | affiliateId: ${affiliateId || 'N/A'} | planPurchaseId: ${planPurchase._id} | planName: ${plan.name} | totalPaid: ${totalPaid}`
  )

  // 6. Send confirmation email
  try {
    const mail_helper = require('../../../core/utility/helpers/mail_helper')

    // Prepare card image for email
    let cardImageData = {
      path: `src/templates/assets/images/${cardImage}`,
      cid: 'planCard',
      mimeType: 'image/png'
    }

    // If we have the buffer from generation, use it instead of the static file
    if (cardBuffer) {
      cardImageData = {
        content: cardBuffer,
        cid: 'planCard',
        mimeType: 'image/png'
      }
    }

    await mail_helper.sendWithTemplate({
      to: updatedCustomer.email,
      subject: `Congratulations, your ${plan.name} plan has been activated`,
      templatePath: 'payment/card_mail.hbs',
      data: {
        planName: plan.name,
        cardImageUrl: cardImageUrl ? `${AWS_S3.S3_PUBLIC_URL}${cardImageUrl}` : null
      },
      inlineImages: [
        {
          path: 'src/templates/assets/images/logo.svg',
          cid: 'logo',
          mimeType: 'image/svg+xml'
        },
        cardImageData
      ]
    })
  } catch (mailError) {
    // We don't want to fail the whole process if email fails, so just log it
    logError(
      `[PAYMENT] Failed to send confirmation email | customerId: ${customerId} | error: ${mailError.message}`
    )
  }
}
