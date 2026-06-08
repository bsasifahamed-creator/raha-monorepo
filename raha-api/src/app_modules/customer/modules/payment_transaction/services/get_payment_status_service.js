const PaymentTransactionRepo = require('../../../../../app/repos/PaymentTransactionRepo')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

module.exports = async ({ paymentTransactionId, stripeSessionId, customerId }) => {
  const matchQuery = { customer: customerId, deleted: false }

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
    refNo: 1,
    paymentStatus: 1,
    planName: 1,
    amount: 1,
    vatAmount: 1,
    totalAmount: 1,
    currency: 1,
    createdAt: 1,
    failureReason: 1
  })

  if (!payment) {
    throwValidationError('Payment not found')
  }

  // If paid, try to get the cardImageUrl from the customer's active plan
  let cardImageUrl = null
  if (payment.paymentStatus === 'Paid') {
    const CustomerRepo = require('../../../../../app/repos/CustomerRepo')
    const customer = await CustomerRepo.findOneData({ _id: customerId }, { activePlan: 1 })
    if (customer && customer.activePlan) {
      cardImageUrl = customer.activePlan.cardImageUrl
    }
  }

  return {
    success: true,
    data: {
      ...payment.toObject(),
      cardImageUrl
    }
  }
}
