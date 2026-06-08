const PermissionModuleRepo = require('../../../core/repos/permission_module_repo')
const {
  availableModuleNamesAndProps
} = require('../../../core/utility/constants/permission_constants')

module.exports = async () => {
  for (const {
    module,
    displayName,
    permissionModules,
    subModules = []
  } of availableModuleNamesAndProps) {
    const existingModule = await PermissionModuleRepo.getData({
      moduleName: module
    })
    if (!existingModule) {
      await PermissionModuleRepo.saveData({
        moduleName: module,
        displayName,
        availablePermissions: permissionModules,
        subModules: !subModules.length
          ? undefined
          : subModules.map(subModule => ({
              moduleName: subModule.module,
              displayName: subModule.displayName,
              availablePermissions: subModule.permissionModules
            }))
      })
      console.log(`${module} Permission module loaded`)
    } else if (existingModule.subModules && (existingModule.subModules?.length !== subModules?.length)) {
      const newModules = subModules.filter(
        subModule =>
          !existingModule.subModules.find(
            ({ moduleName }) => moduleName === subModule.module
          )
      ).map(subModule => ({
        moduleName: subModule.module,
        displayName: subModule.displayName,
        availablePermissions: subModule.permissionModules
      }))
      await PermissionModuleRepo.findByIdAndUpdate(
        existingModule._id,
        {
          $set: {
            subModules: [...existingModule.subModules, ...newModules]
          }
        }
      )
    }
  }
}
