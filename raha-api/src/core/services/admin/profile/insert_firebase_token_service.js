//repos
const AuthRepo = require('../../../repos/admin_user_repo')
const { tokenCouldntInsert } = require('../../../utility/constants/error_messages')
const { throwError } = require('../../../utility/errors/custom_error')

module.exports = async ({ firebaseToken = '' }, accessToken, userId = '') => {
  const adminUser = await AuthRepo.getData({ _id: userId })
  const insertedToken = await adminUser.setFirebaseToken(accessToken, firebaseToken)
  if (insertedToken){
    return {
      data: { insertedToken: true },
      message: ""
    }
  }
  throwError(tokenCouldntInsert)
}
