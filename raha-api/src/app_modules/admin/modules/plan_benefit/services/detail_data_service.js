const PlanBenefitRepo = require('../../../../../app/repos/PlanBenefitRepo')

module.exports = async ({ planId, categoryId }) => {
  const existingData = await PlanBenefitRepo.getData(
    { plan: planId, category: categoryId },
    { plan: 1, category: 1, discountPercentage: 1, benefits: 1 },
    undefined,
    undefined,
    true
  )

  return {
    success: true,
    message: existingData ? 'Benefits found.' : 'No benefits added for this plan and category.',
    data: existingData || {}
  }
}
