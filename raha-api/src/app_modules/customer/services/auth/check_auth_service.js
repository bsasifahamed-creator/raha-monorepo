const CustomerRepo = require('../../../../app/repos/CustomerRepo')
const ControllerError = require('../../../../core/utility/errors/ControllerError')
const insert_failed_request = require('../../../../core/services/insert_failed_request')

module.exports = async ({ accessToken = '', ip_address }) => {
  const { user, success, expired } = await CustomerRepo.checkAuthTokenDetailed(accessToken)
  if (expired) {
    throw new ControllerError('Token Expired')
  }

  if (success) {
    return {
      message: '',
      data: {
        user: user.toJSON()
      }
    }
  }

  await insert_failed_request(ip_address)
}
