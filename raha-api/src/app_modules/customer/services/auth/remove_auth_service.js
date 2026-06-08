const CustomerRepo = require('../../../../app/repos/CustomerRepo')

module.exports = async ({ accessToken = '', userId, remove_all = false }) => {
  const customer = await CustomerRepo.getSingleValidData({ _id: userId })

  customer.removeAuthToken(accessToken, remove_all)

  return {
    loggedOut: true,
    message: 'Customer logged out successfully'
  }
}
