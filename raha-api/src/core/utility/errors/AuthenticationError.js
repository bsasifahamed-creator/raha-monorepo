const ControllerError = require('./ControllerError')
const errorMessage = 'Invalid Credentials'

class AuthenticationError extends ControllerError {
  constructor() {
    super(errorMessage, errorMessage)
    this.name = 'AuthenticationError'
  }
}

module.exports = AuthenticationError