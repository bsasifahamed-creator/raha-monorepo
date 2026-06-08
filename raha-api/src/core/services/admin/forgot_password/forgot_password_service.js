//repo
const AdminUserRepo = require('../../../repos/admin_user_repo')
const AdminUserForgotPasswordRepo = require('../../../repos/admin_user_forgot_password_repo')

//services
const string_helper = require('../../../utility/string_utility')
const { throwError } = require('../../../utility/errors/custom_error')
const { subDays } = require('../../../utility/date_utility')
const { signPayload } = require('../../../utility/helpers/jwt_helper')
const { hashString } = require('../../../utility/helpers/bcrypt_helper')

//constants
const {
  MC_FORGOT_PASSWORD_DAY_MAX_LIMIT
} = require('../../../modules/cookee_csrf/constants/module_constants')

module.exports = async ({ email = '' }) => {
  const user = await AdminUserRepo.getData({ email, active: true })
  if (user) {
    const filter_date = subDays(undefined, 1)
    const requestSuccessCount =
      await AdminUserForgotPasswordRepo.getDocumentsCount({
        user: user._id,
        resetSuccess: true,
        createdAt: { $gte: filter_date }
      })
    if (requestSuccessCount < MC_FORGOT_PASSWORD_DAY_MAX_LIMIT) {
      const forgotPasswordEntry = await AdminUserForgotPasswordRepo.createNew({
        user: user._id
      })
      const randomToken = string_helper.generate_random_string(256)
      const token = signPayload({
        _id: user._id.toString(),
        tokenId: forgotPasswordEntry._id,
        token: randomToken
      })
      forgotPasswordEntry.token = await hashString(randomToken)
      await forgotPasswordEntry.save()
      return [user.name, token]
    }
    throwError('Max reset count reached')
  }
  throwError('User not found')
}
