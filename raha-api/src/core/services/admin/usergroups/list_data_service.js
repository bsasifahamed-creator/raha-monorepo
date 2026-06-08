const UserGroupRepo = require('../../../repos/user_group_repo')

module.exports = async ({ limit = 0, skip = 0, searchText = '' }) => {
  const matchQuery = { adminUserGroup: true, deleted: false }

  if (searchText) {
    matchQuery.name = { $regex: searchText, $options: 'i' }
  }

  const [data] = await UserGroupRepo.aggregateData(
    [
      { $match: matchQuery },
      {
        $facet: {
          totalCount: [{ $count: 'totalCount' }],
          data: [
            { $sort: { _id: -1 } },
            { $skip: Number(skip) },
            { $limit: Number(limit) },
            {
              $project: {
                name: 1,
                active: 1,
                isSuperUser: 1
              }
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
