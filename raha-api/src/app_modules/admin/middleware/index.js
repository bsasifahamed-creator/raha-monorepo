const BaseModuleMW = require('../../../routers/helper_classes/module_middleware')
const ModuleConstants = require('../utility/module_constants')

const AdminUserRepo = require('../repos/auth_repo')
const {
  availablePermissions: {
    listPermission,
    addPermission,
    updatePermission,
    deletePermission,
    exportPermission
  }
} = require('../../../core/utility/constants/permission_constants')
const unauthorizedAccess = 'Unauthorized Access'

const checkPermission = (moduleName, permissionToCheck) => {
  return async (req, res, next) => {
    const assignedPermissions = req?.user?.usergroup?.assignedPermissions
    if (assignedPermissions?.length) {
      const assignedPermission = assignedPermissions.find(
        ({ permissionModule, subPermissionModule }) => {
          if (permissionModule.moduleName === moduleName) return true

          return permissionModule.subModules?.some(sub => {
            return (
              sub._id.toString() === subPermissionModule?.toString() &&
              sub.moduleName === moduleName
            )
          })
        }
      )

      if (assignedPermission?.assignedPermissions.includes(permissionToCheck)) {
        return next()
      }
    }
    return next(unauthorizedAccess)
  }
}

class AdminMW extends BaseModuleMW {
  async checkSuperUserRoute(req, res, next) {
    if (req.isSuperUser) {
      return next()
    }
    return next(unauthorizedAccess)
  }

  async checkProfileToken(ip_address, token) {
    //services
    const data = {
      success: false,
      message: '',
      user: {},
      expired: false,
      isSuperUser: false
    }
    const { user, success } = await AdminUserRepo.checkAuthTokenDetailed(token)
    if (success) {
      data.user = user //user
      data.userFound = true
      data.accessToken = token
      data.isSuperUser = data?.user?.usergroup?.isSuperUser
    } else {
      await this.insertRequestFailed(ip_address) //insert request failled
    }
    return data
  }

  adminPermissionMW(modulePermissionName) {
    return {
      listPermissionMW: checkPermission(modulePermissionName, listPermission),
      addPermissionMW: checkPermission(modulePermissionName, addPermission),
      updatePermissionMW: checkPermission(
        modulePermissionName,
        updatePermission
      ),
      deletePermissionMW: checkPermission(
        modulePermissionName,
        deletePermission
      ),
      exportPermissionMW: checkPermission(
        modulePermissionName,
        exportPermission
      )
    }
  }
}

module.exports = new AdminMW(
  ModuleConstants.MC_API_ACCESS_TOKEN_KEY,
  ModuleConstants.MC_API_TOKEN_VALID_KEY,
  ModuleConstants.MC_TOKEN_VALID_GENERAL_ROUTE,
  true
)
