//repos
const {
  CommonErrors
} = require('../../../../app_modules/admin/utility/error_messages')
const ModuleRepo = require('../../../repos/admin_user_repo')
const { throwValidationError } = require('../../../utility/errors/custom_error')
const {
  validateEmail
} = require('../../../utility/helpers/form_validation_helper')

//helpers

module.exports = async ({ email = '' }, userId = null) => {
  const isEmailValid = email && validateEmail(email)
  if (isEmailValid) {
    const matchQuery = {
      email,
      deleted: false
    }
    if (userId){
      matchQuery._id = { $ne: userId }
    }
    const adminUserWithEmail = await ModuleRepo.getData(matchQuery)
    return !!adminUserWithEmail
  }
  throwValidationError(CommonErrors.invalidEmail)
}
