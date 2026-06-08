//repo
const AdminUserRepo = require('../../../repos/admin_user_repo')
const AdminUserForgotPasswordRepo = require('../../../repos/admin_user_forgot_password_repo')

//library
const { verifyToken } = require('../../../utility/helpers/jwt_helper')
const { TokenExpiredError } = require('jsonwebtoken')
const { throwError } = require('../../../utility/errors/custom_error')
const { tokenExpired, noForgotPasswordEntry, hashDoesntMatch, adminUserNotFound } = require('../../../utility/constants/error_messages')
const { subHours } = require('../../../utility/date_utility')
const insert_failed_request = require('../../insert_failed_request')
const { compareHashes } = require('../../../utility/helpers/bcrypt_helper')

module.exports = async ({ token, password, ip_address }) => {
  try {
    const decoded = verifyToken(token)
    if (decoded.tokenId && decoded.token) {
      const filter_date = subHours(undefined, 2)
      const forgotPasswordEntryOfToken =
        await AdminUserForgotPasswordRepo.findOneData({
          _id: decoded.tokenId,
          createdAt: { $gte: filter_date },
          valid: true
        }) //getting admin valid requests
      if (forgotPasswordEntryOfToken) {
        //looping through requests
        const isHashMatching = await compareHashes(
          decoded.token,
          forgotPasswordEntryOfToken.token
        )
        if (isHashMatching) {
          const adminUser = await AdminUserRepo.getData({
            _id: forgotPasswordEntryOfToken.user
          })
          if (adminUser) {
            const data = { data: { resetSuccess: false }, message: '' }
            adminUser.password = password
            await adminUser.save()
            forgotPasswordEntryOfToken.valid = false
            forgotPasswordEntryOfToken.resetSuccess = true
            await forgotPasswordEntryOfToken.save()
            data.data.resetSuccess = true
            return data
          }
          throw adminUserNotFound
        }
        throw hashDoesntMatch
      }
      throw noForgotPasswordEntry
    }
  } catch (error) {
    await insert_failed_request(ip_address) //save request failled
    if (error instanceof TokenExpiredError) {
      throwError(tokenExpired)
    }
    throwError(error)
  }
}
