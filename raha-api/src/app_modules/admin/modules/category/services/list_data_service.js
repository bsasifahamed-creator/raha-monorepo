const CategoryRepo = require('../../../../../app/repos/CategoryRepo')

module.exports = async ({ limit = 10, skip = 0, searchText }) => {
  const matchQuery = {}

  if (searchText) {
    matchQuery.name = { $regex: searchText, $options: 'i' }
  }

  const [data] = await CategoryRepo.aggregateData([
    {
      $match: matchQuery
    },
    {
      $lookup: {
        from: 'plans',
        let: { planIds: '$plans', categoryId: '$_id' },
        pipeline: [
          {
            $match: {
              $expr: { $in: ['$_id', '$$planIds'] }
            }
          },
          {
            $lookup: {
              from: 'planbenefits',
              let: { planId: '$_id', categoryId: '$$categoryId' },
              pipeline: [
                {
                  $match: {
                    $expr: {
                      $and: [{ $eq: ['$plan', '$$planId'] }, { $eq: ['$category', '$$categoryId'] }]
                    }
                  }
                },
                { $project: { discountPercentage: 1, _id: 0 } }
              ],
              as: 'benefit'
            }
          },
          {
            $addFields: {
              discountPercentage: {
                $ifNull: [{ $arrayElemAt: ['$benefit.discountPercentage', 0] }, 0]
              }
            }
          },
          { $project: { benefit: 0, deleted: 0, createdAt: 0, updatedAt: 0, active: 0, __v: 0 } }
        ],
        as: 'plans'
      }
    },
    {
      $project: {
        deleted: 0,
        updatedAt: 0,
        createdAt: 0,
        active: 0,
        __v: 0,
        plans: { deleted: 0, createdAt: 0, updatedAt: 0, active: 0, refNo: 0, __v: 0 }
      }
    },
    {
      $facet: {
        data: [{ $skip: Number(skip) }, { $limit: Number(limit) }],
        totalCount: [{ $count: 'totalCount' }]
      }
    }
  ])

  return {
    data: data?.data,
    totalCount: data?.totalCount?.[0]?.totalCount ?? 0
  }
}
