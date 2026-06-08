const PaymentTransactionRepo = require('../../../app/repos/PaymentTransactionRepo')
const { PAYMENT_STATUS } = require('../../../app/utility/constants/payment_constants')
const { STRIPE_EVENTS } = require('../../../app/utility/constants/stripe_constants')
const { logInfo, logError } = require('../../../core/utility/log_utility')

module.exports = async (eventData, eventType) => {
  const isExpired = eventType === STRIPE_EVENTS.CHECKOUT_SESSION_EXPIRED
  const newStatus = isExpired ? PAYMENT_STATUS.EXPIRED : PAYMENT_STATUS.FAILED

  // For session events, use session.id; for payment_intent events, use payment_intent.id
  const sessionId = eventData.id || eventData.metadata?.sessionId
  const paymentIntentId =
    typeof eventData.payment_intent === 'object'
      ? eventData.payment_intent?.id
      : eventData.payment_intent
  const metadata = eventData.metadata || {}
  const { paymentId } = metadata

  logInfo(`[PAYMENT] Processing ${eventType} | sessionId: ${sessionId} | paymentId: ${paymentId}`)

  // Find payment by paymentId from metadata or by stripeSessionId
  let payment
  if (paymentId) {
    payment = await PaymentTransactionRepo.findOneData({ _id: paymentId, deleted: false })
  }
  if (!payment && sessionId) {
    payment = await PaymentTransactionRepo.findOneData({
      stripeSessionId: sessionId,
      deleted: false
    })
  }

  if (!payment) {
    logError(
      `[PAYMENT] Payment record not found for failed/expired event | sessionId: ${sessionId}`
    )
    return
  }

  // Idempotency: skip if already in a terminal state
  if (
    payment.paymentStatus === PAYMENT_STATUS.PAID ||
    payment.paymentStatus === PAYMENT_STATUS.FAILED ||
    payment.paymentStatus === PAYMENT_STATUS.EXPIRED ||
    payment.paymentStatus === PAYMENT_STATUS.CANCELLED
  ) {
    logInfo(
      `[PAYMENT] Payment already in terminal state (${payment.paymentStatus}), skipping | paymentId: ${payment._id}`
    )
    return
  }

  const failureReason = isExpired
    ? 'Checkout session expired'
    : eventData.last_payment_error?.message || 'Payment failed'

  payment.paymentStatus = newStatus
  payment.failureReason = failureReason
  if (paymentIntentId) {
    payment.stripePaymentId = paymentIntentId
  }
  await payment.save()

  logInfo(
    `[PAYMENT] Payment marked as ${newStatus} | paymentId: ${payment._id} | reason: ${failureReason}`
  )
}
