//repos
const ModuleRepo = require('../../../repos/user_group_repo')

//constants
const {
  CommonErrors
} = require('../../../../app_modules/admin/utility/error_messages')
const {
  throwValidationError
} = require('../../../utility/errors/custom_error')
const {
  isValidObjectID
} = require('../../../utility/helpers/mongoose_helper')

const validate = async ({ name, id }) => {
  const validationResponse = {
    message: '',
    success: false
  }
  if (id && !isValidObjectID(id)) {
    validationResponse.message = CommonErrors.INVALID_ID_PROVIDED
  }
  if (!name) {
    validationResponse.message = CommonErrors.INSUFFICIENT_DATA
  }
  return {
    message: validationResponse.message,
    success: !validationResponse.message
  }
}

module.exports = async (incomingUserGroupData) => {
  const validationResponse = await validate(incomingUserGroupData) //validating data
  const filter = {
    deleted: false,
    name: incomingUserGroupData.name
  }

  if (incomingUserGroupData.id) {
    filter._id = { $ne: incomingUserGroupData.id }
  }

  const existingData = await ModuleRepo.getData(filter)
  if (existingData) {
    validationResponse.message = CommonErrors.DATA_ALREADY_EXISTS
    validationResponse.success = false
  }

  if (validationResponse.success) {
    const res = { message: '', data: { data: null } }
    const userGroupData = incomingUserGroupData.id
      ? await ModuleRepo.getData({ _id: incomingUserGroupData.id, adminUserGroup: true })
      : ModuleRepo.createNew({ adminUserGroup: true })
    if (incomingUserGroupData.id && !userGroupData) {
      throwValidationError(CommonErrors.INVALID_ID_PROVIDED)
    }
    Object.assign(userGroupData, {
      name: incomingUserGroupData.name,
      isSuperUser: incomingUserGroupData.isSuperUser
    })
    await userGroupData.save()
    res.data.data = userGroupData.toJSON()
    return res
  } else {
    throwValidationError(validationResponse.message)
  }
}
