const PlanPurchaseRepo = require('../../../../../app/repos/PlanPurchaseRepo')
const { convertDateToNativeDate } = require('../../../../../core/utility/date_utility')
const { convertToObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { createLookupAndUnwindStage } = require('../../../../../core/utility/helpers/mongodb_helper')

module.exports = async ({
  limit = 10,
  skip = 0,
  searchText,
  customerId,
  fromDate = null,
  toDate = null,
  affiliateId,
  planId
}) => {
  const matchQuery = {}

  if (fromDate && toDate) {
    matchQuery.createdAt = {
      $gte: convertDateToNativeDate(fromDate),
      $lte: convertDateToNativeDate(toDate, true)
    }
  }

  if (affiliateId) {
    matchQuery.affiliate = convertToObjectID(affiliateId)
  }

  if (planId) {
    matchQuery.plan = convertToObjectID(planId)
  }

  if (customerId) {
    matchQuery.customer = convertToObjectID(customerId)
  }

  const [data] = await PlanPurchaseRepo.aggregateData([
    {
      $match: matchQuery
    },
    ...createLookupAndUnwindStage({
      from: 'plans',
      localField: 'plan',
      foreignField: '_id',
      as: 'plan'
    }),
    ...(customerId
      ? []
      : [
          ...createLookupAndUnwindStage({
            from: 'customers',
            localField: 'customer',
            foreignField: '_id',
            as: 'customer'
          }),
          ...createLookupAndUnwindStage({
            from: 'affiliates',
            localField: 'affiliate',
            foreignField: '_id',
            as: 'affiliate'
          }),
          ...(searchText
            ? [
                {
                  $match: {
                    'customer.fullName': { $regex: searchText, $options: 'i' }
                  }
                }
              ]
            : [])
        ]),
    {
      $project: {
        refNo: 1,
        createdAt: 1,
        customer: { fullName: 1, phoneNumber: 1, email: 1 },
        plan: { name: 1 },
        affiliate: { name: 1 },
        totalPaid: 1,
        endDate: 1,
        isSuperseded: 1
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
