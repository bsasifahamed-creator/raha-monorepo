const fs = require('fs')
const path = require('path')
const handlebars = require('handlebars')
const { SendMailClient } = require('zeptomail')
const { logInfo, logError } = require('../log_utility')

/**
 * ZeptoMail Helper for sending emails using official ZeptoMail SDK
 */
class MailHelper {
  constructor() {
    this.apiKey = process.env.ZEPTOMAIL_API_KEY
    this.apiUrl = process.env.ZEPTOMAIL_API_URL || 'https://api.zeptomail.in/v1.1/email'
    this.fromEmail = process.env.ZEPTOMAIL_FROM_EMAIL
    this.fromName = process.env.ZEPTOMAIL_FROM_NAME

    this.client = new SendMailClient({
      url: this.apiUrl,
      token: this.apiKey
    })
  }

  /**
   * Send an email using a Handlebars template
   * @param {Object} options
   * @param {string} options.to - Recipient email
   * @param {string} options.subject - Email subject
   * @param {string} options.templatePath - Path to .hbs template relative to src/templates/views
   * @param {Object} options.data - Data to inject into the template
   * @param {Array} options.inlineImages - Array of { path: string, cid: string, mimeType: string }
   */
  async sendWithTemplate(options) {
    try {
      const { to, subject, templatePath, data, inlineImages = [] } = options

      // 1. Read and compile template
      const fullTemplatePath = path.join(process.cwd(), 'src/templates/views', templatePath)
      const templateSource = fs.readFileSync(fullTemplatePath, 'utf8')
      const template = handlebars.compile(templateSource)
      const htmlBody = template(data)

      // 2. Prepare inline images
      const preparedImages = inlineImages.map(img => {
        let imageBuffer
        if (img.content) {
          imageBuffer = img.content
        } else {
          const imgPath = path.join(process.cwd(), img.path)
          imageBuffer = fs.readFileSync(imgPath)
        }

        return {
          content: imageBuffer.toString('base64'),
          mime_type: img.mimeType || 'image/png',
          cid: img.cid
        }
      })

      // 3. Send using SDK
      const response = await this.client.sendMail({
        from: {
          address: this.fromEmail,
          name: this.fromName
        },
        to: [
          {
            email_address: {
              address: to
            }
          }
        ],
        subject: subject,
        htmlbody: htmlBody,
        inline_images: preparedImages
      })

      logInfo(`[MAIL] Email sent successfully to ${to} | Response: ${JSON.stringify(response)}`)
      return response
    } catch (error) {
      const errorMessage = error.message || (typeof error === 'string' ? error : JSON.stringify(error))
      logError(`[MAIL] Failed to send email | Error: ${errorMessage}`)
      throw error
    }
  }
}

module.exports = new MailHelper()
