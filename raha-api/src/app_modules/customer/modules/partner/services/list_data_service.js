const CategoryRepo = require('../../../../../app/repos/CategoryRepo')
const PartnerRepo = require('../../../../../app/repos/PartnerRepo')
const { convertToObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { APPROVAL_STATUS } = require('../../../../../app/utility/constants/approval_constants')

module.exports = async ({ limit = 10, skip = 0, searchText, planId, slug = null }) => {
  const matchQuery = {
    active: true,
    $or: [{ status: APPROVAL_STATUS.APPROVED }, { status: { $exists: false } }]
    // TODO: Update DB and remove this { status: { $exists: false }
  }

  if (searchText) {
    matchQuery.name = { $regex: searchText, $options: 'i' }
  }

  if (planId) {
    matchQuery.plans = { $in: [convertToObjectID(planId)] }
  }

  if (slug) {
    const [category] = await CategoryRepo.findLeanData({ slug: slug })
    matchQuery.categories = convertToObjectID(category?._id)
  }

  const [data] = await PartnerRepo.aggregateData([
    {
      $match: matchQuery
    },
    {
      $project: {
        name: 1,
        image: 1,
        location: 1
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
