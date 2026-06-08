const { createTransport } = require('nodemailer')
const { EMAIL_PROVIDER } = require('../../../config/app_config')

const transport = createTransport({
  host: EMAIL_PROVIDER.EMAIL_HOST,
  port: EMAIL_PROVIDER.PORT,
  auth: {
    user: EMAIL_PROVIDER.AUTH_USER,
    pass: EMAIL_PROVIDER.AUTH_PASSWORD
  }
})

transport.verify((error) => {
  if (error){
    return console.log('Email server is not available')
  }
  console.log('Email Server OK')
})

module.exports = transport