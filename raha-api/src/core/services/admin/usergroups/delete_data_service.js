//repos
const ModuleRepo = require('../../../repos/user_group_repo')

//Constants
const {
  AC_INVALID_ID_PROVIDED
} = require('../../../../app/utility/constants/app_constants')
const {
  throwError
} = require('../../../utility/errors/custom_error')
const {
  isValidObjectID
} = require('../../../utility/helpers/mongoose_helper')

module.exports = async ({ id }) => {
  if (id && isValidObjectID(id)) {
    const response = { message: '', data: { deleted: false } }
    const deletedData = await ModuleRepo.softDeleteById(id)
    if (deletedData) {
      response.data.deleted = true
      return response
    }
  }
  throwError(AC_INVALID_ID_PROVIDED)
}
