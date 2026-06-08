const { convertDateToNativeDate } = require('../../../../../core/utility/date_utility')
const PaymentTransactionRepo = require('../../../../../app/repos/PaymentTransactionRepo')
const { convertToObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { createLookupAndUnwindStage } = require('../../../../../core/utility/helpers/mongodb_helper')

module.exports = async ({
  limit = 10,
  skip = 0,
  searchText,
  fromDate = null,
  toDate = null,
  paymentStatus,
  planId
}) => {
  const matchQuery = { deleted: false }

  if (fromDate && toDate) {
    matchQuery.createdAt = {
      $gte: convertDateToNativeDate(fromDate),
      $lte: convertDateToNativeDate(toDate, true)
    }
  }

  if (paymentStatus) {
    matchQuery.paymentStatus = paymentStatus
  }

  if (planId) {
    matchQuery.plan = convertToObjectID(planId)
  }

  const [data] = await PaymentTransactionRepo.aggregateData([
    {
      $match: matchQuery
    },
    ...createLookupAndUnwindStage({
      from: 'customers',
      localField: 'customer',
      as: 'customer'
    }),
    ...createLookupAndUnwindStage({
      from: 'plans',
      localField: 'plan',
      as: 'plan'
    }),
    ...createLookupAndUnwindStage({
      from: 'affiliates',
      localField: 'affiliate',
      as: 'affiliate',
      isOptional: true
    }),
    ...(searchText
      ? [
          {
            $match: {
              $or: [
                { planName: { $regex: searchText, $options: 'i' } },
                { 'customer.fullName': { $regex: searchText, $options: 'i' } },
                { 'customer.email': { $regex: searchText, $options: 'i' } },
                { 'affiliate.name': { $regex: searchText, $options: 'i' } }
              ]
            }
          }
        ]
      : []),
    {
      $project: {
        refNo: 1,
        customerName: '$customer.fullName',
        customerPhone: '$customer.phoneNumber',
        customerEmail: '$customer.email',
        affiliateName: '$affiliate.name',
        planName: 1,
        amount: 1,
        vatPercentage: 1,
        vatAmount: 1,
        totalAmount: 1,
        currency: 1,
        paymentStatus: 1,
        stripeSessionId: 1,
        stripePaymentId: 1,
        failureReason: 1,
        createdAt: 1
      }
    },
    {
      $facet: {
        data: [
          {
            $skip: Number(skip)
          },
          {
            $limit: Number(limit)
          }
        ],
        totalCount: [
          {
            $count: 'totalCount'
          }
        ]
      }
    }
  ])

  return {
    data: data?.data,
    totalCount: data?.totalCount?.[0]?.totalCount ?? 0
  }
}
