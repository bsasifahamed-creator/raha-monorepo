const check_email_service = require("../../../../../core/services/admin/admins/check_email_service")

module.exports = async ({ email }) => {
    return {
        data: await check_email_service({ email }),
        message: ""
    }
}