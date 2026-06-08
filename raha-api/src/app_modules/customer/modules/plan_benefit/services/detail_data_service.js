const PlanBenefitRepo = require('../../../../../app/repos/PlanBenefitRepo')
const { CommonErrors } = require('../../../../admin/utility/error_messages')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

module.exports = async ({ planId, categoryId }) => {
  const existingData = await PlanBenefitRepo.getData(
    { plan: planId, category: categoryId },
    { plan: 1, category: 1, discountPercentage: 1 },
    undefined,
    undefined,
    true
  )

  if (!existingData) {
    throwValidationError(CommonErrors.notFound)
  }

  return {
    success: true,
    data: existingData
  }
}
