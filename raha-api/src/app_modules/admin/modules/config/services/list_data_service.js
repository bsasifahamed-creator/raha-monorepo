const ConfigRepo = require('../../../../../app/repos/ConfigRepo')
const { convertDateToNativeDate } = require('../../../../../core/utility/date_utility')

module.exports = async ({
  limit = 10,
  skip = 0,
  searchText,
  fromDate = null,
  toDate = null,
  status
}) => {
  const matchQuery = {}

  if (searchText) {
    matchQuery.$or = [{ name: { $regex: searchText, $options: 'i' } }]
  }

  if (fromDate && toDate) {
    matchQuery.createdAt = {
      $gte: convertDateToNativeDate(fromDate),
      $lte: convertDateToNativeDate(toDate, true)
    }
  }

  if (status) {
    matchQuery.active = status === 'Active'
  }

  const [data] = await ConfigRepo.aggregateData([
    {
      $match: matchQuery
    },
    {
      $facet: {
        data: [
          {
            $skip: Number(skip)
          },
          {
            $limit: Number(limit)
          },
          {
            $project: {
              name: 1,
              active: 1,
              createdAt: 1,
              refNo: 1
            }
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
