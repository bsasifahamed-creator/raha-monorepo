const ConfigRepo = require('../../../../../app/repos/ConfigRepo')

module.exports = async ({ limit = Number.MAX_SAFE_INTEGER, skip = 0 }) => {
  const matchQuery = {
    active: true
  }

  const [data] = await ConfigRepo.aggregateData([
    {
      $match: matchQuery
    },
    {
      $project: {
        _id: 1,
        name: 1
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
