const PlanPurchaseRepo = require('../../../../../app/repos/PlanPurchaseRepo')

const date_utility = require('../../../../../core/utility/date_utility')
const { PAYMENT_STATUS } = require('../../../../../app/utility/constants/payment_constants')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

/**
 * Get graph data for different types (sales / visits).
 * @param {Object} options
 * @param {string} [options.datePeriod] - 'Daily' | 'Weekly' | 'Monthly' | 'Yearly'
 * @param {string} [options.type] - 'sales' | 'visits'
 */
module.exports = async ({ datePeriod, type = 'sales' } = {}) => {
  const filter = datePeriod || 'Monthly'

  const { dates, startDate, endDate } = date_utility.generateDynamicDateRange(filter)

  const dateFormat = {
    Daily: '%Y-%m-%d',
    Weekly: '%Y-%m-%d',
    Monthly: '%Y-%m',
    Yearly: '%Y'
  }[filter]

  let repo = null
  let matchStage = {}
  let groupStage = {
    _id: { $dateToString: { format: dateFormat, date: '$createdAt' } },
    count: { $sum: 1 }
  }
  let includeTotalAmount = false

  switch ((type || '').toLowerCase()) {
    case 'sales':
      repo = PlanPurchaseRepo
      includeTotalAmount = true
      matchStage = {
        paymentStatus: PAYMENT_STATUS.PAID,
        createdAt: { $gte: startDate, $lte: endDate }
      }
      // sum up number of purchases and totalPaid
      groupStage.totalAmount = { $sum: '$totalPaid' }
      break

    // case 'visits':
    //   repo = VisitRepo
    //   includeTotalAmount = false
    //   matchStage = {
    //     createdAt: { $gte: startDate, $lte: endDate }
    //   }
    //   break

    default:
      throwValidationError(`Unsupported type "${type}". Supported: sales, visits`)
  }

  const pipeline = [{ $match: matchStage }, { $group: groupStage }, { $sort: { _id: 1 } }]

  const data = await repo.aggregateData(pipeline, true)

  const result = dates.map(date => {
    if (filter === 'Weekly') {
      const weekStart = new Date(date.start)
      const weekEnd = new Date(date.end)

      const weekData = data.filter(item => {
        const itemDate = new Date(item._id)
        return itemDate >= weekStart && itemDate <= weekEnd
      })

      const totalAmount = includeTotalAmount
        ? weekData.reduce((sum, item) => sum + (Number(item.totalAmount) || 0), 0)
        : 0

      const count = weekData.reduce((sum, item) => sum + (Number(item.count) || 0), 0)

      return {
        label: date.start,
        totalAmount,
        count
      }
    }

    const existing = data.find(item => item._id === date)
    return {
      label: date,
      totalAmount: existing && includeTotalAmount ? Number(existing.totalAmount || 0) : 0,
      count: existing ? Number(existing.count || 0) : 0
    }
  })

  return {
    success: true,
    graphData: result
  }
}
