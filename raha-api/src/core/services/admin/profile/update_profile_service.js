const {
  CommonErrors
} = require('../../../../app_modules/admin/utility/error_messages')
//repos
const ModuleRepo = require('../../../repos/admin_user_repo')

//services
const check_email_service = require('../admins/check_email_service')
const process_temp_file_service = require('.././../../../app/services/general_services/file_temp/process_temp_file_service')
const {
  validateEmail
} = require('../../../utility/helpers/form_validation_helper')
const { throwValidationError } = require('../../../utility/errors/custom_error')
const { compareHashes } = require('../../../utility/helpers/bcrypt_helper')

module.exports = async (
  {
    name = null,
    email = null,
    newPassword = null,
    currentPassword = null,
    uploadedImage,
    profileImage = null,
    removeImage = false
  },
  userId,
  token
) => {
  const data = { message: '', data: { updatedUser: false } }
  const adminUserToUpdate = await ModuleRepo.getSingleValidData({ _id: userId })
  if (name) {
    adminUserToUpdate.name = name
  }

  if ((newPassword && currentPassword) || (email && adminUserToUpdate.email != email)) {
    const isCurrPassRight = await compareHashes(
      currentPassword,
      adminUserToUpdate.password
    )

    if (isCurrPassRight && newPassword) {
      adminUserToUpdate.password = newPassword
      await adminUserToUpdate.removeAuthTokensExceptOneToken(token)
    }

    if (!isCurrPassRight) {
      throwValidationError(CommonErrors.INCORRECT_OLD_PASSWORD)
    }
  }

  if (email) {
    if (validateEmail(email)) {
      const isOtherUserHaveThisEmail = await check_email_service(
        { email },
        userId
      )
      if (!isOtherUserHaveThisEmail) {
        adminUserToUpdate.email = email
      } else {
        throwValidationError(CommonErrors.EMAIL_ALREADY_USED)
      }
    } else {
      throwValidationError(CommonErrors.invalidEmail)
    }
  }

  adminUserToUpdate.image = removeImage
    ? ''
    : uploadedImage
      ? uploadedImage
      : // ? await process_temp_file_service({
        //     row_id: profileImage,
        //     move_folder: `/admin/${adminUserToUpdate._id}`
        //   })
        adminUserToUpdate.image
  await adminUserToUpdate.save()
  data.data.updatedUser = true
  data.data.updatedImage = uploadedImage ? adminUserToUpdate.image : ''
  return data
}
