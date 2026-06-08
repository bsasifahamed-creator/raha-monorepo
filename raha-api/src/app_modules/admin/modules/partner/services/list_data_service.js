const PartnerRepo = require('../../../../../app/repos/PartnerRepo')
const { createLookupStage } = require('../../../../../core/utility/helpers/mongodb_helper')
const { convertToObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { APPROVAL_STATUS } = require('../../../../../app/utility/constants/approval_constants')

module.exports = async ({
  limit = 10,
  skip = 0,
  status = APPROVAL_STATUS.APPROVED,
  searchText,
  planId,
  categoryId
}) => {
  const matchQuery = { status }

  if (searchText) {
    matchQuery.$or = [
      { name: { $regex: searchText, $options: 'i' } },
      { contactName: { $regex: searchText, $options: 'i' } },
      { phoneNumber: { $regex: searchText, $options: 'i' } },
      { email: { $regex: searchText, $options: 'i' } }
    ]
  }

  if (categoryId) {
    matchQuery.categories = { $in: [convertToObjectID(categoryId)] }
  }

  if (planId) {
    matchQuery.plans = { $in: [convertToObjectID(planId)] }
  }

  const [data] = await PartnerRepo.aggregateData([
    {
      $match: matchQuery
    },
    createLookupStage({
      from: 'categories',
      localField: 'categories',
      foreignField: '_id',
      as: 'categories'
    }),
    createLookupStage({
      from: 'plans',
      localField: 'plans',
      foreignField: '_id',
      as: 'plans'
    }),
    {
      $project: {
        refNo: 1,
        image: 1,
        name: 1,
        contactName: 1,
        address: 1,
        description: 1,
        categories: { name: 1 },
        phoneNumber: 1,
        email: 1,
        plans: { _id: 1, name: 1, tier: 1 },
        location: { coordinates: 1 },
        active: 1,
        status: 1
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
