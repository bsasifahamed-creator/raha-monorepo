const PlanPurchaseRepo = require('../../../../../app/repos/PlanPurchaseRepo')
const { startOfDay, addDays } = require('../../../../../core/utility/date_utility')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')
const { PAYMENT_STATUS } = require('../../../../../app/utility/constants/payment_constants')
const { convertToObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')

const getRevenueStats = async affiliateId => {
  const [result] = await PlanPurchaseRepo.aggregateData(
    [
      {
        $match: {
          affiliate: convertToObjectID(affiliateId),
          paymentStatus: PAYMENT_STATUS.PAID
        }
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$affiliateRevenue' },
          salesCount: { $sum: 1 },
          customers: { $addToSet: '$customer' }
        }
      }
    ],
    true
  )
  return {
    totalRevenue: result?.totalRevenue || 0,
    salesCount: result?.salesCount || 0,
    uniqueCustomers: result?.customers?.length || 0
  }
}

const getExpiringSoon = async affiliateId => {
  const today = startOfDay()
  const sevenDaysLater = addDays(today, 7)

  const expiringSoonCount = await PlanPurchaseRepo.getDocumentsCount({
    affiliate: convertToObjectID(affiliateId),
    paymentStatus: PAYMENT_STATUS.PAID,
    endDate: { $gte: today, $lte: sevenDaysLater }
  })
  return expiringSoonCount
}

module.exports = async ({ affiliateId }) => {
  try {
    const [revenueStats, expiringSoonCount] = await Promise.all([
      getRevenueStats(affiliateId),
      getExpiringSoon(affiliateId)
    ])

    return {
      success: true,
      data: {
        revenue: revenueStats.totalRevenue,
        sales: revenueStats.salesCount,
        customers: revenueStats.uniqueCustomers,
        expiringSoon: expiringSoonCount
      }
    }
  } catch (error) {
    throwValidationError('Error fetching dashboard summary')
  }
}
