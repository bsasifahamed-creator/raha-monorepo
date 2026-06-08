const transport = require("./init_mail_transport")
const { EMAIL_PROVIDER } = require('../../../config/app_config')

module.exports = async ({
  toName = '',
  toEmail = '',
  subject = '',
  bodyHTML = ''
}) => {
  return await new Promise((resolve, reject) => {
    transport.sendMail(
      {
        from: EMAIL_PROVIDER.FROM,
        to: {
          name: toName,
          address: toEmail
        },
        subject,
        html: bodyHTML
      },
      (err) => {
        if (err) {
          reject("Mail Couldn't Send")
        }
        resolve(true)
      }
    )
  })
}
