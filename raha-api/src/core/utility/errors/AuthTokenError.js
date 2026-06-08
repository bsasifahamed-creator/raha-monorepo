class AuthTokenError extends Error {
  constructor(message = 'Invalid token') {
    super()
    this.name = 'Authorization Failed'
    this.message = message
  }
}

module.exports = AuthTokenError
