const CustomerRepo = require('../../../../../../../app/repos/CustomerRepo')

module.exports = async ({ limit = 10, skip = 0, searchText }) => {
  const matchQuery = {}

  if (searchText) {
    matchQuery.$or = [
      { firstName: { $regex: searchText, $options: 'i' } },
      { lastName: { $regex: searchText, $options: 'i' } },
      { email: { $regex: searchText, $options: 'i' } }
    ]
  }

  const [data] = await CustomerRepo.aggregateData([
    {
      $match: matchQuery
    },
    {
      $project: {
        deleted: 0,
        updatedAt: 0,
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
