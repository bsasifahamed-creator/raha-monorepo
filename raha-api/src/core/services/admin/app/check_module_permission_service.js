//services
const { PermissionModuleErrors } = require('../../../../app_modules/admin/utility/error_messages')
const usergroup_permissions_service = require('../../permissions/usergroup_permissions_service')
const { throwError } = require('../../../utility/errors/custom_error')

module.exports = async ({ user_group, moduleName = [] }) => {
  if (moduleName){
    const data = {
      data: { haveModulePermission: false, assignedPermissions: [] },
      message: ''
    }
    const userGroupPermissions = await usergroup_permissions_service(user_group)
    const modulePermissions = userGroupPermissions?.length
      ? userGroupPermissions.find(
          ({ permissionModule }) => moduleName === permissionModule.moduleName
        )
      : undefined
    if (modulePermissions) {
      data.data.haveModulePermission = true
      data.data.assignedPermissions = modulePermissions.assignedPermissions
    }
    return data
  }
  throwError(PermissionModuleErrors.MODULE_NAME_MISSING)
}
