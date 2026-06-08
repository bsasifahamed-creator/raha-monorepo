const PaymentTransactionRepo = require('../../../../../app/repos/PaymentTransactionRepo')
const { PAYMENT_STATUS } = require('../../../../../app/utility/constants/payment_constants')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')
const { logInfo } = require('../../../../../core/utility/log_utility')

module.exports = async ({ paymentTransactionId, stripeSessionId, affiliateId }) => {
  const matchQuery = { affiliate: affiliateId, deleted: false }

  if (paymentTransactionId) {
    if (!isValidObjectID(paymentTransactionId)) {
      throwValidationError('Valid Payment Transaction ID is required')
    }
    matchQuery._id = paymentTransactionId
  } else if (stripeSessionId) {
    matchQuery.stripeSessionId = stripeSessionId
  } else {
    throwValidationError('Payment Transaction ID or Stripe Session ID is required')
  }

  const payment = await PaymentTransactionRepo.findOneData(matchQuery)

  if (!payment) {
    throwValidationError('Payment not found or you are not authorized to cancel it')
  }

  // Only cancel if it's currently PENDING or PROCESSING
  if (payment.paymentStatus === PAYMENT_STATUS.PENDING || payment.paymentStatus === PAYMENT_STATUS.PROCESSING) {
    payment.paymentStatus = PAYMENT_STATUS.CANCELLED
    payment.failureReason = 'Affiliate cancelled the payment process'
    await payment.save()

    logInfo(`[PAYMENT-AFFILIATE] Payment marked as CANCELLED by affiliate | paymentId: ${payment._id}`)
  }

  return {
    success: true,
    message: 'Payment cancelled successfully',
    data: {
      paymentId: payment._id,
      status: payment.paymentStatus
    }
  }
}
