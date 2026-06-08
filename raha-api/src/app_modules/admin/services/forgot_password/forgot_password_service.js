//services
const forgot_password_service = require('../../../../core/services/admin/forgot_password/forgot_password_service')
const send_email_service = require('../../../../core/services/email/send_email_service')
const { compile } = require('../../../../core/utility/helpers/hbs_helper')
const emailTemplate = compile('views/admin/admin_forgot_password.hbs')
const resetPasswordURL = `${process.env.ADMIN_FRONT_APP_URL}reset-password`

module.exports = async ({ email = '' }) => {
  const data = { data: { emailSent: false }, message: '' }
  const [userName, token] = await forgot_password_service({ email })
  if (userName) {
    data.data.emailSent = await send_email_service({
      toName: userName,
      toEmail: email,
      subject: 'Reset Your Password - MenuSafe',
      bodyHTML: emailTemplate({
        resetURL: `${resetPasswordURL}?key=${token}`
      })
    })
    if (process.env.NODE_ENV === 'development') {
      data.data.token = token
    }
  }
  return data
}
