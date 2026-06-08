const AdminUserRepo = require('../../../repos/admin_user_repo')
const { convertToObjectID } = require('../../../utility/helpers/mongoose_helper')

module.exports = async (
  { limit = Number.MAX_SAFE_INTEGER, skip = 0, searchText = '', usergroup = '' },
  requestedUser
) => {
  const matchQuery = { deleted: false }

  if (usergroup) {
    matchQuery.usergroup = { $eq: convertToObjectID(usergroup) }
  }

  if (requestedUser) {
    matchQuery._id = { $ne: requestedUser }
  }

  if (searchText) {
    matchQuery.$or = [
      { name: { $regex: searchText, $options: 'i' } },
      { email: { $regex: searchText, $options: 'i' } }
    ]
  }

  const [data] = await AdminUserRepo.aggregateData(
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
              $lookup: {
                from: 'usergroups',
                localField: 'usergroup',
                foreignField: '_id',
                as: 'usergroup'
              }
            },
            {
              $unwind: { path: '$usergroup' }
            },
            {
              $project: {
                name: 1,
                email: 1,
                active: 1,
                image: 1,
                usergroup: {
                  _id: 1,
                  isSuperUser: 1,
                  name: 1
                }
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
