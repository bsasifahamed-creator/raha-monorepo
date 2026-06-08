const PlanRepo = require('../../../../../app/repos/PlanRepo')

module.exports = async ({ limit = 10, skip = 0, searchText }) => {
  const matchQuery = {}

  if (searchText) {
    matchQuery.name = { $regex: searchText, $options: 'i' }
  }

  const [data] = await PlanRepo.aggregateData([
    {
      $match: matchQuery
    },
    {
      $project: {
        deleted: 0,
        updatedAt: 0,
        createdAt: 0,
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
