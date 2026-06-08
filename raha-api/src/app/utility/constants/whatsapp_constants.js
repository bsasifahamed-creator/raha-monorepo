const constants = {
  WP_API_URL: 'https://graph.facebook.com/v24.0',
  WP_PHONE_NUMBER_ID: '383313191540107',
  WP_ACCESS_TOKEN: process.env.WP_ACCESS_TOKEN || ''
}

module.exports = Object.freeze(constants)
