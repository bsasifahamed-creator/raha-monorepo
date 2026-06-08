const { CommonErrors } = require('../../../../app_modules/admin/utility/error_messages')
const { throwError } = require('../../../utility/errors/custom_error')
//repos
const ModuleRepo = require('../../../repos/admin_user_repo')

module.exports = async ({ id = '' }) => {
    let adminUser = await ModuleRepo.getData({ _id: id })
    if (adminUser) {
        const data = { data: { newStatus: false, data: null }, message: "" }
        adminUser.active = data.data.newStatus = !adminUser.active
        await adminUser.save()
        data.data.data = adminUser
        return data
    }
    throwError(CommonErrors.INVALID_ID_PROVIDED)
}