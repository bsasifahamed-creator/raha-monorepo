const CustomerRepo = require('../../../../../app/repos/CustomerRepo')
const { PLANS } = require('../../../../../app/utility/constants/plan_constants')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

module.exports = async () => {
  try {
    const [data] = await CustomerRepo.aggregateData([
      {
        $match: {
          active: true,
          'activePlan.name': { $ne: null }
        }
      },
      {
        $group: {
          _id: '$activePlan.name',
          value: { $sum: 1 }
        }
      },
      {
        $group: {
          _id: null,
          totalUsers: { $sum: '$value' },
          data: {
            $push: {
              category: '$_id',
              value: '$value'
            }
          }
        }
      },
      {
        $unwind: '$data'
      },
      {
        $addFields: {
          'data.percentage': {
            $concat: [
              {
                $toString: {
                  $round: [
                    {
                      $multiply: [{ $divide: ['$data.value', '$totalUsers'] }, 100]
                    },
                    0
                  ]
                }
              },
              '%'
            ]
          }
        }
      },
      {
        $addFields: {
          'data.order': {
            $switch: {
              branches: [
                { case: { $eq: ['$data.category', PLANS.CORE] }, then: 1 },
                { case: { $eq: ['$data.category', PLANS.PULSE] }, then: 2 },
                { case: { $eq: ['$data.category', PLANS.Zenith] }, then: 3 }
              ],
              default: 999
            }
          }
        }
      },
      {
        $sort: {
          'data.order': 1
        }
      },
      {
        $unset: 'data.order'
      },
      {
        $group: {
          _id: null,
          totalUsers: { $first: '$totalUsers' },
          graphData: { $push: '$data' }
        }
      },
      {
        $project: {
          _id: 0,
          totalUsers: 1,
          graphData: 1
        }
      }
    ])

    return {
      success: true,
      data: {
        totalUsers: data?.totalUsers ?? 0,
        graphData: data?.graphData ?? []
      }
    }
  } catch (err) {
    throwValidationError('Error fetching plan analytics summary')
  }
}
