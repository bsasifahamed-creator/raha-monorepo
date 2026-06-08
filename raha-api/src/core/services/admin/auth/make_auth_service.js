const AdminUserRepo = require('../../../repos/admin_user_repo')
const AuthenticationError = require('../../../utility/errors/AuthenticationError')
const insert_failed_request = require('../../insert_failed_request')

module.exports = async ({ email, password, single_auth = false, ip_address }) => {
  if (email && password) {
    const { user, accessToken } = await AdminUserRepo.makeAuth(
      email,
      password,
      single_auth
    )
    if (user) {
      return { data: { user, accessToken }, message: '' }
    }
  }
  await insert_failed_request(ip_address)
  throw new AuthenticationError('Invalid Credentials')
}