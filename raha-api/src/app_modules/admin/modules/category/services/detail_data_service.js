const CategoryRepo = require('../../../../../app/repos/CategoryRepo')
const { CommonErrors } = require('../../../utility/error_messages')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')
const { createLookupStage } = require('../../../../../core/utility/helpers/mongodb_helper')
const { convertToObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')

module.exports = async ({ id }) => {
  const [existingData] = await CategoryRepo.aggregateData([
    {
      $match: { _id: convertToObjectID(id) }
    },
    createLookupStage({
      from: 'plans',
      localField: 'plans',
      foreignField: '_id',
      as: 'plans'
    }),
    {
      $lookup: {
        from: 'planbenefits',
        let: { categoryId: '$_id', planIds: '$plans._id' },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [{ $eq: ['$category', '$$categoryId'] }, { $in: ['$plan', '$$planIds'] }]
              }
            }
          },
          {
            $project: {
              _id: 0,
              plan: 1,
              discountPercentage: 1,
              benefits: 1
            }
          }
        ],
        as: 'planBenefits'
      }
    },
    {
      $addFields: {
        plans: {
          $map: {
            input: '$plans',
            as: 'plan',
            in: {
              $mergeObjects: [
                '$$plan',
                {
                  $let: {
                    vars: {
                      benefit: {
                        $first: {
                          $filter: {
                            input: '$planBenefits',
                            as: 'pb',
                            cond: { $eq: ['$$pb.plan', '$$plan._id'] }
                          }
                        }
                      }
                    },
                    in: {
                      discountPercentage: {
                        $ifNull: ['$$benefit.discountPercentage', 0]
                      },
                      benefits: {
                        $ifNull: ['$$benefit.benefits', []]
                      }
                    }
                  }
                }
              ]
            }
          }
        }
      }
    },
    {
      $project: {
        planBenefits: 0,
        __v: 0,
        deleted: 0,
        createdAt: 0,
        updatedAt: 0,
        active: 0,
        plans: {
          createdAt: 0,
          updatedAt: 0,
          active: 0,
          deleted: 0,
          __v: 0
        }
      }
    }
  ])

  if (!existingData) {
    throwValidationError(CommonErrors.notFound)
  }

  return {
    success: true,
    data: existingData
  }
}
