const PlanPurchaseRepo = require('../../../../../app/repos/PlanPurchaseRepo')
const { convertToObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { createLookupAndUnwindStage } = require('../../../../../core/utility/helpers/mongodb_helper')

module.exports = async ({ limit = 10, skip = 0, affiliateId }) => {
  const matchQuery = {
    affiliate: convertToObjectID(affiliateId)
  }

  const [data] = await PlanPurchaseRepo.aggregateData([
    {
      $match: matchQuery
    },
    ...createLookupAndUnwindStage({
      from: 'customers',
      localField: 'customer',
      foreignField: '_id',
      as: 'customer'
    }),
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
        ],
        uniqueUsers: [
          {
            $group: {
              _id: '$customer._id'
            }
          },
          {
            $count: 'uniqueUsers'
          }
        ]
      }
    }
  ])

  return {
    data: data?.data,
    totalCount: data?.totalCount?.[0]?.totalCount ?? 0,
    uniqueUsers: data?.uniqueUsers?.[0]?.uniqueUsers ?? 0
  }
}
