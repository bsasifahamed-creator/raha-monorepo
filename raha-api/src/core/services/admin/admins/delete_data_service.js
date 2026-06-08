//repos
const remove_file_directory_service = require('../../../../app/services/general_services/file_ops/delete_file_service')
const {
  CommonErrors
} = require('../../../../app_modules/admin/utility/error_messages')
const ModuleRepo = require('../../../repos/admin_user_repo')
const { throwError } = require('../../../utility/errors/custom_error')
const { isValidObjectID } = require('../../../utility/helpers/mongoose_helper')

//services

module.exports = async ({ id }) => {
  if (id && isValidObjectID(id)) {
    const adminUser = await ModuleRepo.getData({ _id: id })
    if (adminUser) {
      //checking row
      const data = { data: { deleted: false, message: '' } }
      if (adminUser.image){
        await remove_file_directory_service(adminUser.image) //remove image
      }
      await ModuleRepo.softDeleteById(id) //delete row
      data.data.deleted = true
      return data
    }
  }
  throwError(CommonErrors.INVALID_ID_PROVIDED)
}
