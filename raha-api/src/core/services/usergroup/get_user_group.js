const UserGroupRepo = require('../../../core/repos/user_group_repo')

const getUserGroup = (takeFullData, idOnly) => async (userGroupName) => {
  const existingUserGroupDetails = await UserGroupRepo.getSingleValidData({
    name: userGroupName
  })
  return takeFullData
    ? existingUserGroupDetails
    : idOnly
    ? existingUserGroupDetails._id
    : null
}

module.exports = {
  getUserGroup: getUserGroup(true),
  getUserGroupId: getUserGroup(false, true)
}
