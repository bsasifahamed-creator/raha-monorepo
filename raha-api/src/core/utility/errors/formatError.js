const multer = require('multer')
const {
  PRODUCTION_DEFAULT_ERROR_MESSAGE
} = require('../../../app/utility/constants/app_constants')
const { logError } = require('../log_utility')
const AuthTokenError = require('./AuthTokenError')
const ControllerError = require('./ControllerError')
const mongoose = require('mongoose')

/**
 * Formats error responses with user-friendly messages
 * @param {Error} thrownError - The error object thrown
 * @param {string} endPointName - Name of the endpoint where error occurred
 * @returns {Object} Formatted error details
 */
const formatError = (
  thrownError = PRODUCTION_DEFAULT_ERROR_MESSAGE,
  endPointName,
  statusCode
) => {
  const errorDetails = {
    errorCode: 400,
    message: PRODUCTION_DEFAULT_ERROR_MESSAGE,
    errors: []
  }

  let developmentErrorMessage = ''

  // Handle specific error types
  if (thrownError instanceof ControllerError) {
    developmentErrorMessage = thrownError.originalMessage
    errorDetails.message = thrownError.message
    errorDetails.errorCode = thrownError.statusCode
    errorDetails.data = thrownError.data
  } else if (thrownError instanceof AuthTokenError) {
    developmentErrorMessage = thrownError.message
    errorDetails.message = 'Authentication failed. Please login again.'
    errorDetails.errorCode = 401
  } else if (thrownError instanceof multer.MulterError) {
    developmentErrorMessage = thrownError.message
    errorDetails.message = 'File upload error'
    errorDetails.errorCode = 400
  }
  // Handle Mongoose Validation Errors
  else if (thrownError instanceof mongoose.Error.ValidationError) {
    developmentErrorMessage = thrownError.message
    errorDetails.message = 'Validation failed'
    errorDetails.errorCode = 422

    // Format mongoose validation errors
    Object.keys(thrownError.errors).forEach(key => {
      errorDetails.errors.push({
        field: key,
        message: formatValidationMessage(thrownError.errors[key])
      })
    })
  }
  // Handle Mongoose Cast Errors (Invalid IDs)
  else if (thrownError instanceof mongoose.Error.CastError) {
    developmentErrorMessage = thrownError.message
    errorDetails.message = `Invalid ${thrownError.path}: ${thrownError.value}`
    errorDetails.errorCode = 400
  }
  // Handle Mongoose Duplicate Key Errors
  else if (thrownError.code === 11000) {
    developmentErrorMessage = thrownError.message
    const field = Object.keys(thrownError.keyPattern)[0]
    errorDetails.message = `${field} already exists`
    errorDetails.errorCode = 409
  } else if (thrownError === 'Unauthorized Access') {
    developmentErrorMessage = thrownError
    errorDetails.message = thrownError
    errorDetails.errorCode = 403
  }
  // Handle general errors
  else {
    developmentErrorMessage = thrownError.message || thrownError
    errorDetails.message =
      process.env.NODE_ENV === 'development'
        ? developmentErrorMessage
        : PRODUCTION_DEFAULT_ERROR_MESSAGE
  }

  // Log the error with endpoint information
  logError(`${developmentErrorMessage} - ${endPointName}`)

  // Clean up response
  if (errorDetails.errors.length === 0) {
    delete errorDetails.errors
  }

  return errorDetails
}

/**
 * Formats mongoose validation error messages to be user-friendly
 * @param {Object} error - Mongoose validation error object
 * @returns {string} Formatted error message
 */
const formatValidationMessage = error => {
  switch (error.kind) {
    case 'required':
      return `${error.path} is required`
    case 'enum':
      return `${error.path} must be one of: ${error.properties.enumValues.join(', ')}`
    case 'minlength':
      return `${error.path} must be at least ${error.properties.minlength} characters`
    case 'maxlength':
      return `${error.path} cannot exceed ${error.properties.maxlength} characters`
    case 'min':
      return `${error.path} must be at least ${error.properties.min}`
    case 'max':
      return `${error.path} cannot exceed ${error.properties.max}`
    case 'regexp':
      return `${error.path} format is invalid`
    default:
      return error.message
  }
}

module.exports = formatError
