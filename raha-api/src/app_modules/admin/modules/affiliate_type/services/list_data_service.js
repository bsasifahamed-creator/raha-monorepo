const AffiliateTypeRepo = require('../../../../../app/repos/AffiliateTypeRepo')

module.exports = async ({ limit = 10, skip = 0, searchText }) => {
  const matchQuery = {}

  if (searchText) {
    matchQuery.name = { $regex: searchText, $options: 'i' }
  }

  const [data] = await AffiliateTypeRepo.aggregateData([
    {
      $match: matchQuery
    },
    {
      $project: {
        refNo: 1,
        name: 1,
        active: 1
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
