const PlanBenefitRepo = require('../../../../../app/repos/PlanBenefitRepo')
const { CommonErrors } = require('../../../utility/error_messages')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

const validate = (plan, category, benefitId) => {
  const validationResponse = { message: '' }

  if (!plan || (plan && !isValidObjectID(plan))) {
    validationResponse.message = 'Valid Plan ID is Required'
  }

  if (!category || (category && !isValidObjectID(category))) {
    validationResponse.message = 'Valid Category ID is Required'
  }

  if (!benefitId || (benefitId && !isValidObjectID(benefitId))) {
    validationResponse.message = 'Valid Benefit ID is Required'
  }

  return {
    success: !validationResponse.message,
    message: validationResponse.message
  }
}

module.exports = async ({ plan, category, benefitId }) => {
  const validationResponse = validate(plan, category, benefitId)
  if (!validationResponse.success) {
    throwValidationError(validationResponse.message)
  }

  const result = await PlanBenefitRepo.findOneAndUpdate(
    { plan, category, deleted: false, 'benefits._id': benefitId },
    { $pull: { benefits: { _id: benefitId } } },
    { new: true }
  )

  if (!result) {
    throwValidationError(CommonErrors.INVALID_ID_PROVIDED)
  }

  return {
    success: true,
    message: 'Plan benefit deleted successfully'
  }
}
