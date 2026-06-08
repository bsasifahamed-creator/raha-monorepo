const {
  CommonErrors
} = require('../../../app_modules/admin/utility/error_messages')
const UserGroupRepo = require('../../repos/user_group_repo')
const { throwError } = require('../../utility/errors/custom_error')
const { isValidObjectID } = require('../../utility/helpers/mongoose_helper')

/**
 * Getting Usergroup permission modules
 * @param {*} user_group
 * @returns
 */
module.exports = async (user_group) => {
  if (user_group && isValidObjectID(user_group)) {
    const userGroupDetails = await UserGroupRepo.getSingleValidData(
      { _id: user_group },
      { assignedPermissions: 1 },
      undefined,
      {
        path: 'assignedPermissions.permissionModule',
        select: { moduleName: 1 }
      }
    )
    if (userGroupDetails) {
      return userGroupDetails.assignedPermissions
    }
  }
  throwError(CommonErrors.INVALID_ID_PROVIDED)
}
