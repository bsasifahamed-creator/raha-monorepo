const CategoryRepo = require('../../../../../app/repos/CategoryRepo')
const { convertToObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')

// General List
module.exports = async ({ limit = Number.MAX_SAFE_INTEGER, skip = 0, searchText, planId }) => {
  const matchQuery = {
    active: true,
    deleted: false
  }

  if (searchText) {
    matchQuery.name = { $regex: searchText, $options: 'i' }
  }

  if (planId) {
    matchQuery.plans = { $in: [convertToObjectID(planId)] }
  }

  const [data] = await CategoryRepo.aggregateData(
    [
      {
        $match: matchQuery
      },
      {
        $project: {
          name: 1,
          slug: 1,
          image: 1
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
