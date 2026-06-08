const PlanPurchaseRepo = require('../../../../../app/repos/PlanPurchaseRepo')
const { PAYMENT_STATUS } = require('../../../../../app/utility/constants/payment_constants')
const { convertToObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const date_utility = require('../../../../../core/utility/date_utility')

module.exports = async ({ affiliateId }) => {
  const filter = 'Weekly'

  const { dates, startDate, endDate } = date_utility.generateDynamicDateRange(filter, 8)

  const data = await PlanPurchaseRepo.aggregateData(
    [
      {
        $match: {
          affiliate: convertToObjectID(affiliateId),
          paymentStatus: PAYMENT_STATUS.PAID,
          createdAt: {
            $gte: startDate,
            $lte: endDate
          }
        }
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          totalPaid: { $sum: '$totalPaid' },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ],
    true
  )

  const result = dates.map(date => {
    const weekData = data.filter(
      item => new Date(item._id) >= new Date(date.start) && new Date(item._id) <= new Date(date.end)
    )

    return {
      label: `${date.start}/${date.end}`,
      value: weekData.reduce((sum, item) => sum + item.count, 0),
      totalPaid: weekData.reduce((sum, item) => sum + item.totalPaid, 0)
    }
  })

  return { data: result }
}
