//repos
const ModuleRepo = require("../../../repos/admin_user_repo")
const UserGroupRepo = require("../../../repos/user_group_repo")

//services
const check_email_service = require("./check_email_service")
// const process_temp_file_service = require(".././../../../app/services/general_services/file_temp/process_temp_file_service")
const delete_file_service = require("../../../../app/services/general_services/file_ops/delete_file_service")

//CONSTANTS
const { throwError } = require("../../../utility/errors/custom_error")
const {
  CommonErrors
} = require("../../../../app_modules/admin/utility/error_messages")
const ControllerError = require("../../../utility/errors/ControllerError")
const { validateBoolean } = require("../../../utility/helpers/form_validation_helper")

module.exports = async ({
  id = "",
  name,
  email,
  password,
  userGroup,
  uploadedImage,
  temp_image_file_id = "",
  removeImage = false
}) => {
  const adminUser = id
    ? await ModuleRepo.getData({ _id: id })
    : ModuleRepo.createNew({})
  if (id && !adminUser) {
    throwError(CommonErrors.INVALID_ID_PROVIDED)
  }
  if (validateBoolean(removeImage) && adminUser.image) {
    await delete_file_service(adminUser.image)
  }
  const anotherAdminWithThisEmail = await check_email_service(
    { email },
    adminUser._id
  )
  const validUserGroupData = await UserGroupRepo.getData({ _id: userGroup })
  if (!validUserGroupData) {
    throw new ControllerError("Invalid User Group")
  }
  if (anotherAdminWithThisEmail) {
    throw new ControllerError("Email Already Exists")
  }

  const data = { message: "", data: {addedData: null} }
  Object.assign(adminUser, {
    name,
    email,
    image: validateBoolean(removeImage)
      ? ""
      : uploadedImage
      ? uploadedImage
      : adminUser.image,
    // image: remove_file
    //   ? null
    //   : temp_image_file_id
    //   ? await process_temp_file_service({
    //       row_id: temp_image_file_id,
    //       move_folder: `adminUser/${adminUser._id}`
    //     })
    //   : adminUser.image,
    usergroup: userGroup
  })
  if (password) {
    adminUser.password = password
  }

  await adminUser.save()
  await adminUser.populate("usergroup","name"),
  data.data = {
    addedData: adminUser.toJSON()
  }
  return data
}
