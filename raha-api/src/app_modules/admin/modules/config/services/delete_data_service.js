const ModuleRepo = require('../../../../../app/repos/ConfigRepo')

const {
  throwValidationError
} = require('../../../../../core/utility/errors/custom_error')
const {
  isValidObjectID
} = require('../../../../../core/utility/helpers/mongoose_helper')

const { CommonErrors } = require('../../../utility/error_messages')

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
  if (validationResponse.success) {
    const data = { data: { success: null }, message: '' }
    //TODO: perform hard delete and Delete Coupons if batch not started
    const deletedData = await ModuleRepo.softDeleteById(id)
    if (deletedData) {
      data.data.success = true
      return data
    }
    throwValidationError(CommonErrors.INVALID_ID_PROVIDED)
  }
  throwValidationError(validationResponse.message)
}
