const AffiliateTypeRepo = require('../../../../../app/repos/AffiliateTypeRepo')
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

  const updatedModule = await AffiliateTypeRepo.toggleActive(id)
  if (!updatedModule) {
    throwValidationError(CommonErrors.INVALID_ID_PROVIDED)
  }

  return {
    success: true,
    message: 'Affiliate type toggled successfully',
    data: updatedModule
  }
}
