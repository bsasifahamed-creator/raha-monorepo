//repos
const PermissionModuleRepo = require('../../../../core/repos/permission_module_repo')
//services
const get_file_base_urls_service = require('./get_file_base_urls_service')
const configCacheManager = require('../../../../app/services/config/config_cache_manager')
const list_data_service = require('../../../../app_modules/admin/modules/plan/services/list_data_service')

module.exports = async () => {
  const configData = await configCacheManager.getConfig()
  const plans = await list_data_service({})

  return {
    baseURLs: get_file_base_urls_service(),
    permissionModules: await PermissionModuleRepo.getAllData(
      { deleted: false },
      {
        _id: 1,
        moduleName: 1,
        displayName: 1,
        availablePermissions: 1,
        subModules: {
          _id: 1,
          moduleName: 1,
          displayName: 1,
          availablePermissions: 1
        }
      }
    ),
    plans: plans?.data
      // ?.map(plan => {
      //   return {
      //     label: plan.name,
      //     value: plan._id
      //   }
      // })
      .reverse()
  }
}
