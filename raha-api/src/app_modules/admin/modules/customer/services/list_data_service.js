const CustomerRepo = require('../../../../../app/repos/CustomerRepo')
const { convertToObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')

module.exports = async ({ limit = 10, skip = 0, searchText, plan }) => {
  const matchQuery = {}

  if (searchText) {
    matchQuery.$or = [
      { fullName: { $regex: searchText, $options: 'i' } },
      { phoneNumber: { $regex: searchText, $options: 'i' } },
      { email: { $regex: searchText, $options: 'i' } }
    ]
  }

  if (plan) {
    matchQuery['activePlan.plan'] = convertToObjectID(plan)
  }

  const [data] = await CustomerRepo.aggregateData([
    {
      $match: matchQuery
    },
    {
      $project: {
        refNo: 1,
        fullName: 1,
        phoneNumber: 1,
        email: 1,
        activePlan: {
          name: 1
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
  ])

  return {
    data: data?.data,
    totalCount: data?.totalCount?.[0]?.totalCount ?? 0
  }
}
