const axios = require('axios')
const {
  WP_API_URL,
  WP_PHONE_NUMBER_ID,
  WP_ACCESS_TOKEN
} = require('./constants/whatsapp_constants')
const { logError } = require('../../core/utility/log_utility')

/**
 * Send OTP message using a WhatsApp template
 * Supports body + button parameters
 *
 * @param {Object} params
 * @param {string} params.to - Recipient phone number in international format (e.g., '9170XXXXXXXX')
 * @param {string} params.otp - The OTP value to send
 * @param {string} [params.templateName='send_otp_test'] - WhatsApp approved template name
 */
async function sendOtpTemplate({ to, otp, templateName = 'send_otp_test' }) {
  try {
    const payload = {
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to,
      type: 'template',
      template: {
        name: templateName,
        language: { code: 'en' },
        components: [
          {
            type: 'body',
            parameters: [
              {
                type: 'text',
                text: otp
              }
            ]
          },
          {
            type: 'button',
            sub_type: 'url',
            index: '0',
            parameters: [
              {
                type: 'text',
                text: otp
              }
            ]
          }
        ]
      }
    }

    const response = await axios.post(`${WP_API_URL}/${WP_PHONE_NUMBER_ID}/messages`, payload, {
      headers: {
        Authorization: `Bearer ${WP_ACCESS_TOKEN}`,
        'Content-Type': 'application/json'
      }
    })

    return response.data
  } catch (err) {
    logError('Failed to send WhatsApp OTP template:', err.response?.data || err.message)
    throw new Error('Failed to send WhatsApp OTP template')
  }
}

module.exports = { sendOtpTemplate }
