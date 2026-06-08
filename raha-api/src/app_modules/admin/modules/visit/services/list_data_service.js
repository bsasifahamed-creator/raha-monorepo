const VisitRepo = require('../../../../../app/repos/VisitRepo')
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
  planId
}) => {
  const matchQuery = {}

  if (fromDate && toDate) {
    matchQuery.visitDate = {
      $gte: convertDateToNativeDate(fromDate),
      $lte: convertDateToNativeDate(toDate, true)
    }
  }

  if (planId) {
    matchQuery.plan = convertToObjectID(planId)
  }

  if (customerId) {
    matchQuery.customer = convertToObjectID(customerId)
  }

  const [data] = await VisitRepo.aggregateData([
    {
      $match: matchQuery
    },
    {
      $sort: { visitDate: -1 }
    },
    ...createLookupAndUnwindStage({
      from: 'plans',
      localField: 'plan',
      foreignField: '_id',
      as: 'plan'
    }),
    ...createLookupAndUnwindStage({
      from: 'partners',
      localField: 'partner',
      foreignField: '_id',
      as: 'partner'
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
        visitDate: 1,
        customer: { fullName: 1, phoneNumber: 1, email: 1 },
        plan: { name: 1 },
        planName: 1,
        partner: { name: 1, image: 1, address: 1 }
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
