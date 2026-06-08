const userGroupNames = require('../../utility/constants/usergroup_constants')
const UserGroupRepo = require('../../../core/repos/user_group_repo')

const setupUserGroups =
  (userGroups, isAdminUserGroup = false) =>
  async () => {
    for (const eachUserGroup of userGroups) {
      const existingUserGroupDetails = await UserGroupRepo.getSingleValidData({
        name: eachUserGroup
      })
      if (!existingUserGroupDetails) {
        await UserGroupRepo.saveData({
          name: eachUserGroup,
          adminUserGroup: isAdminUserGroup,
          isSuperUser: eachUserGroup === userGroupNames.superAdmin
        })
      }
    }
    return true
  }

module.exports = {
  setupAdminGroups: setupUserGroups([
    userGroupNames.superAdmin,
    userGroupNames.admin
  ], true),
/*   setupNonAdminGroups: setupUserGroups([
    userGroupNames.chefType,
  ]) */
}
