const adminUserRepo = require('../../../core/repos/admin_user_repo')
const {
  getUserGroupId
} = require('../../../core/services/usergroup/get_user_group')
const {
  superAdmin,
  normalAdmin
} = require('../../utility/constants/dummy_admin_constants')
const UserGroupConstants = require('../../utility/constants/usergroup_constants')

module.exports = async () => {
  // super user
  const existingSuperUser = await adminUserRepo.getData({
    email: superAdmin.email
  })
  if (!existingSuperUser) {
    await adminUserRepo.saveData({
      name: superAdmin.name,
      email: superAdmin.email,
      usergroup: await getUserGroupId(UserGroupConstants.superAdmin),
      password: superAdmin.password
    })
  }

  // admin
  const existingAdmin = await adminUserRepo.getData({
    email: normalAdmin.email
  })
  if (!existingAdmin) {
    await adminUserRepo.saveData({
      name: normalAdmin.name,
      email: normalAdmin.email,
      usergroup: await getUserGroupId(UserGroupConstants.admin),
      password: normalAdmin.password
    })
  }
}
