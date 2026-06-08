const ConfigRepo = require('../../../../../app/repos/ConfigRepo')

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
    const res = {
      data: { success: null, active: null, data: null },
      message: ''
    }

    const updatedModule = await ConfigRepo.toggleActive(id)
    if (updatedModule) {
      res.data.data = updatedModule.toJSON()
      res.data.success = true
      res.data.active = updatedModule.active
      return res
    }
    throwValidationError(CommonErrors.INVALID_ID_PROVIDED)
  }
  throwValidationError(validationResponse.message)
}
