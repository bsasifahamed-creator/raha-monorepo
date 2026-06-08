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

module.exports = async ({ id = '' }) => {
  if (id && isValidObjectID(id)) {
    const response = { message: '', data: { newStatus: false, data: null } }
    //get row
    const existingData = await ModuleRepo.getData({ _id: id, adminUserGroup: true })
    if (existingData) {
      // checking if user provided status is equal to existingData status
      response.data.newStatus = existingData.active = !existingData.active
      await existingData.save()
      response.data.data = existingData
      return response
    }
  }
  throwError(AC_INVALID_ID_PROVIDED)
}
