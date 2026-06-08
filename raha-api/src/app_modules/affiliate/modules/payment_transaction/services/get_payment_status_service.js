const PaymentTransactionRepo = require('../../../../../app/repos/PaymentTransactionRepo')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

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

  const payment = await PaymentTransactionRepo.findOneData(matchQuery, {
    paymentStatus: 1,
    planName: 1,
    amount: 1,
    vatAmount: 1,
    totalAmount: 1,
    currency: 1,
    createdAt: 1,
    failureReason: 1,
    customerEmail: 1,
    customerPhone: 1
  })

  if (!payment) {
    throwValidationError('Payment not found')
  }

  return {
    success: true,
    data: payment
  }
}
