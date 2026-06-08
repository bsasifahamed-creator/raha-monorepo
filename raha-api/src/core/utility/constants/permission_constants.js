const availablePermissions = {
  listPermission: 'LIST',
  addPermission: 'ADD',
  updatePermission: 'UPDATE',
  deletePermission: 'DELETE',
  exportPermission: 'EXPORT'
}

module.exports.availablePermissions = availablePermissions
const getPermissionString = (moduleName, subModuleName = '') => {
  return require(
    `../../../app_modules/admin/modules/${moduleName}${subModuleName ? `/modules/${subModuleName}` : ''}/constants/module_constants`
  ).MC_MODULE_PERMISSION
}

const defaultPermissions = [
  availablePermissions.listPermission,
  availablePermissions.addPermission,
  availablePermissions.updatePermission,
  availablePermissions.deletePermission
]

const reportsDefaultPermissions = [
  availablePermissions.listPermission,
  availablePermissions.exportPermission
]

module.exports.availableModuleNamesAndProps = [
  {
    permissionModules: [availablePermissions.listPermission],
    displayName: 'Dashboard',
    module: 'dashboard'
  },
  {
    permissionModules: [...defaultPermissions],
    displayName: 'Customer',
    module: getPermissionString('customer')
  },
  {
    permissionModules: [...defaultPermissions],
    displayName: 'Plan',
    module: getPermissionString('plan')
  },
  {
    permissionModules: [...defaultPermissions],
    displayName: 'Plan Benefit',
    module: getPermissionString('plan_benefit')
  },
  {
    permissionModules: [...defaultPermissions],
    displayName: 'Category',
    module: getPermissionString('category')
  },
  {
    permissionModules: [...defaultPermissions],
    displayName: 'Partner',
    module: getPermissionString('partner')
  },
  {
    permissionModules: [...defaultPermissions],
    displayName: 'Plan Purchase',
    module: getPermissionString('plan_purchase')
  },
  {
    permissionModules: [...defaultPermissions],
    displayName: 'Affiliate',
    module: getPermissionString('affiliate')
  },
  {
    permissionModules: [
      availablePermissions.listPermission,
      availablePermissions.addPermission,
      availablePermissions.updatePermission
    ],
    displayName: 'Config',
    module: getPermissionString('config')
  },
  {
    permissionModules: [],
    displayName: 'Reports',
    module: getPermissionString('reports'),
    subModules: [
      {
        permissionModules: reportsDefaultPermissions,
        displayName: 'Customer Report',
        module: getPermissionString('reports', 'customer_report')
      }
    ]
  }
]
