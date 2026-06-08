const PartnerRepo = require('../../../../../app/repos/PartnerRepo')
const CustomerRepo = require('../../../../../app/repos/CustomerRepo')
const AffiliateRepo = require('../../../../../app/repos/AffiliateRepo')
const PlanPurchaseRepo = require('../../../../../app/repos/PlanPurchaseRepo')

const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')
const { PAYMENT_STATUS } = require('../../../../../app/utility/constants/payment_constants')

const getTotalUSers = async () => {
  return CustomerRepo.getValidDocumentsCount()
}

const getTotalPartners = async () => {
  return PartnerRepo.getValidDocumentsCount()
}

const getTotalAffiliates = async () => {
  return AffiliateRepo.getValidDocumentsCount()
}

const getVisitsThisMonth = async () => {
  return 0
}

const getSalesThisMonth = async () => {
  const now = new Date()
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)

  return PlanPurchaseRepo.getValidDocumentsCount({
    paymentStatus: PAYMENT_STATUS.PAID,
    createdAt: { $gte: monthStart, $lte: now }
  })
}

const getTotalSales = async () => {
  return PlanPurchaseRepo.getValidDocumentsCount({
    paymentStatus: PAYMENT_STATUS.PAID
  })
}

module.exports = async () => {
  try {
    const [
      totalUsers,
      totalPartners,
      totalAffiliates,
      visitsThisMonth,
      salesThisMonth,
      totalSales
    ] = await Promise.all([
      getTotalUSers(),
      getTotalPartners(),
      getTotalAffiliates(),
      getVisitsThisMonth(),
      getSalesThisMonth(),
      getTotalSales()
    ])

    return {
      success: true,
      data: {
        totalUsers,
        totalPartners,
        totalAffiliates,
        visitsThisMonth,
        salesThisMonth,
        totalSales
      }
    }
  } catch (error) {
    throwValidationError('Error fetching dashboard summary')
  }
}
