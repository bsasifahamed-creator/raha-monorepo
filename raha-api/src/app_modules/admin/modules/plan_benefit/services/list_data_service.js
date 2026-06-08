const PlanBenefitRepo = require('../../../../../app/repos/PlanBenefitRepo')
const { convertToObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')

module.exports = async ({ limit = 10, skip = 0, categoryId = null }) => {
  const matchQuery = {}

  if (categoryId) {
    matchQuery.category = convertToObjectID(categoryId)
  }

  const [data] = await PlanBenefitRepo.aggregateData([
    {
      $match: matchQuery
    },
    {
      $project: {
        deleted: 0,
        createdAt: 0,
        updatedAt: 0,
        active: 0,
        __v: 0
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
