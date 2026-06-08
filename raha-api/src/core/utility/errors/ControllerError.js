const {
  PRODUCTION_DEFAULT_ERROR_MESSAGE
} = require('../../../app/utility/constants/app_constants')
class ControllerError extends Error {
  constructor(
    devErrorMessage = '',
    prodErrorMessage = PRODUCTION_DEFAULT_ERROR_MESSAGE,
    statusCode = 400,
    additionalData = {}
  ) {
    super()
    this.originalMessage = devErrorMessage
    this.message = devErrorMessage || prodErrorMessage
    this.statusCode = statusCode
    this.data = additionalData
  }
}

module.exports = ControllerError
