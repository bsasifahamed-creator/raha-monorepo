const ControllerError = require("./ControllerError")

/**
 *
 * @param {String} lowLevelErrorMessage - error message for development purpose
 * @param {String} productionErrorMessage - use only for changing error message in production, defaults to PRODUCTION_DEFAULT_ERROR_MESSAGE value in src/app/app_constants
 */
module.exports = {
  throwError: (lowLevelErrorMessage, productionErrorMessage) => {
    if (lowLevelErrorMessage instanceof Error) {
      throw {
        lowLevelErrorMessage: lowLevelErrorMessage.message,
        productionErrorMessage
      }
    }
    throw { lowLevelErrorMessage, productionErrorMessage }
  },
  throwValidationError: (message, data) => {
    const error = new ControllerError(message)
    error.statusCode = 400
    error.data = data
    throw error
  }
}
