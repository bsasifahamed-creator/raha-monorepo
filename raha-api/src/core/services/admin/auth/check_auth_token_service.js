const adminUserRepo = require('../../../repos/admin_user_repo')
const ControllerError = require('../../../utility/errors/ControllerError')
const insert_failed_request = require('../../insert_failed_request')

module.exports = async ({ accessToken = '', ip_address }) => {
  const { user, success, expired } = await adminUserRepo.checkAuthTokenDetailed(accessToken)
  //check auth service
  if (success) {
    const data = {
      message: '',
      data: {
        user: {},
        firebaseToken: null,
        isSuperUser: false
      }
    }
    data.data.isSuperUser = user?.usergroup?.isSuperUser
    data.data.firebaseToken = await user.getFirebaseToken(accessToken)
    data.data.user = user.toJSON() //user
    return data
  }
  await insert_failed_request(ip_address) //insert request failed
  if (expired){
    throw new ControllerError('Token Expired')
  }
}
