const PartnerRepo = require('../../../../../app/repos/PartnerRepo')
const PlanBenefitRepo = require('../../../../../app/repos/PlanBenefitRepo')
const { CommonErrors } = require('../../../../admin/utility/error_messages')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

module.exports = async ({ id }) => {
  const existingData = await PartnerRepo.getLeanData(
    { _id: id },
    {
      deleted: 0,
      __v: 0,
      active: 0,
      createdAt: 0,
      updatedAt: 0
    },
    undefined,
    ['plans', 'categories']
  )

  if (!existingData) {
    throwValidationError(CommonErrors.notFound)
  }

  // Fetch all benefits for the partner's plans and categories
  const benefits = await PlanBenefitRepo.findLeanData(
    {
      plan: { $in: existingData.plans.map(p => p._id) },
      category: { $in: existingData.categories.map(c => c._id) }
    },
    { plan: 1, category: 1, discountPercentage: 1 },
    undefined,
    1000 // Ensure all benefits are fetched
  )

  // Map categories with discounts into each plan
  existingData.plans = existingData.plans.map(plan => {
    const planCategories = existingData.categories.map(category => {
      const benefit = benefits.find(
        b =>
          b.plan.toString() === plan._id.toString() &&
          b.category.toString() === category._id.toString()
      )
      return {
        ...category,
        discountPercentage: benefit ? benefit.discountPercentage : 0
      }
    })

    return {
      ...plan,
      categories: planCategories
    }
  })

  delete existingData.categories

  return {
    success: true,
    data: existingData
  }
}
