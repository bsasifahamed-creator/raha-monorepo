const EnquiryRepo = require('../../../../../app/repos/EnquiryRepo')
const { convertDateToNativeDate } = require('../../../../../core/utility/date_utility')

module.exports = async ({ limit = 10, skip = 0, searchText, fromDate = null, toDate = null }) => {
  const matchQuery = {}

  if (searchText) {
    matchQuery.$or = [
      { fullName: { $regex: searchText, $options: 'i' } },
      { phoneNumber: { $regex: searchText, $options: 'i' } },
      { email: { $regex: searchText, $options: 'i' } }
    ]
  }

  if (fromDate && toDate) {
    matchQuery.createdAt = {
      $gte: convertDateToNativeDate(fromDate),
      $lte: convertDateToNativeDate(toDate, true)
    }
  }

  const [data] = await EnquiryRepo.aggregateData([
    {
      $match: matchQuery
    },
    {
      $project: {
        createdAt: 1,
        fullName: 1,
        phoneNumber: 1,
        email: 1,
        message: 1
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
