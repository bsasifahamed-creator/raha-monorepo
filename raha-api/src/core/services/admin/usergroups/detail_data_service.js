//repos
const {
  CommonErrors
} = require('../../../../app_modules/admin/utility/error_messages')
const { throwValidationError } = require('../../../utility/errors/custom_error')
const { isValidObjectID } = require('../../../utility/helpers/mongoose_helper')
const ModuleRepo = require('../../../repos/user_group_repo')

module.exports = async ({ id }) => {
  if (id && isValidObjectID(id)) {
    const response = { message: '', data: {} }
    const userGroupDetails = await ModuleRepo.getLeanData(
      { _id: id },
      {
        active: 0,
        deleted: 0,
        createdAt: 0,
        updatedAt: 0
      }
    )
    response.data.data = userGroupDetails

    return response
  }
  throwValidationError(CommonErrors.INVALID_ID_PROVIDED)
}
