const PlanBenefitRepo = require('../../../../../app/repos/PlanBenefitRepo')
const { convertToObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { createLookupAndUnwindStage } = require('../../../../../core/utility/helpers/mongodb_helper')

module.exports = async ({ limit = 10, skip = 0, planId }) => {
  const matchQuery = {
    deleted: false
  }

  if (planId) {
    matchQuery.plan = convertToObjectID(planId)
  }

  const [data] = await PlanBenefitRepo.aggregateData(
    [
      {
        $match: matchQuery
      },
      ...createLookupAndUnwindStage({
        from: 'categories',
        localField: 'category',
        foreignField: '_id',
        as: 'category'
      }),
      {
        $project: {
          deleted: 0,
          createdAt: 0,
          updatedAt: 0,
          active: 0,
          __v: 0,
          category: {
            createdAt: 0,
            updatedAt: 0,
            active: 0,
            deleted: 0,
            __v: 0,
            plans: 0,
            refNo: 0
          }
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
    ],
    true
  )

  return {
    data: data?.data,
    totalCount: data?.totalCount?.[0]?.totalCount ?? 0
  }
}
