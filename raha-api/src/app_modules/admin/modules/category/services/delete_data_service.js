const CategoryRepo = require('../../../../../app/repos/CategoryRepo')
const PlanBenefitRepo = require('../../../../../app/repos/PlanBenefitRepo')

const { CommonErrors } = require('../../../utility/error_messages')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

const validate = id => {
  const validationResponse = { message: '' }

  if (id) {
    if (!isValidObjectID(id)) {
      validationResponse.message = CommonErrors.INVALID_ID_PROVIDED
    }
  }

  return {
    success: !validationResponse.message,
    message: validationResponse.message
  }
}

module.exports = async ({ id }) => {
  const validationResponse = validate(id)
  if (!validationResponse.success) {
    throwValidationError(validationResponse.message)
  }

  const deletedData = await CategoryRepo.softDeleteById(id)
  if (!deletedData) {
    throwValidationError(CommonErrors.INVALID_ID_PROVIDED)
  }

  // Soft delete all PlanBenefits associated with this category
  const planBenefitIds = await PlanBenefitRepo.findData({ category: id }).then(docs =>
    docs.map(d => d._id)
  )
  if (planBenefitIds.length > 0) {
    await PlanBenefitRepo.softDeleteMany(planBenefitIds)
  }

  return {
    success: true,
    message: 'Category deleted successfully'
  }
}
