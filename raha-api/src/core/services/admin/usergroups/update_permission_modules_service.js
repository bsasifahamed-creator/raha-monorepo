//repos
const { CommonErrors } = require("../../../../app_modules/admin/utility/error_messages")
const UserGroupRepo = require("../../../repos/user_group_repo")
const { throwError } = require("../../../utility/errors/custom_error")
const { isValidObjectID } = require("../../../utility/helpers/mongoose_helper")

module.exports = async ({ user_group = '', modules = [] }) => {
  if (user_group && isValidObjectID(user_group)) {
    const userGroupDetails = await UserGroupRepo.getData({ _id: user_group })
    if (userGroupDetails) {
      const data = { message: "", data: { permissionsAssigned: false } }
      userGroupDetails.assignedPermissions = modules.map(({
        module,
        permissions,
        subModule
      }) => ({
        permissionModule: module,
        assignedPermissions: permissions,
        subPermissionModule: subModule
      }))
      await userGroupDetails.save()
      data.data.permissionsAssigned = true
      return data
    }
  }
  throwError(CommonErrors.INVALID_ID_PROVIDED)
}
