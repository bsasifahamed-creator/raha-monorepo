const puppeteer = require('puppeteer')
const QRCode = require('qrcode')
const fs = require('fs').promises
const path = require('path')
const { compile } = require('../../core/utility/helpers/hbs_helper')

class CardGenerator {
  static async generateCard({ customerName, qrData, templateType, expiryDate }) {
    let browser = null
    try {
      // 1. Generate QR Code as Base64
      const qrCodeBase64 = await QRCode.toDataURL(qrData, {
        margin: 1,
        width: 400,
        errorCorrectionLevel: 'L',
        color: {
          dark: '#000000',
          light: '#ffffff'
        }
      })

      // 2. Map template type to image path
      let imageName = 'Zenith.png'
      const lowerType = templateType.toLowerCase()
      if (lowerType.includes('core')) imageName = 'Core.png'
      else if (lowerType.includes('pulse')) imageName = 'Pulse.png'
      else if (lowerType.includes('zenith')) imageName = 'Zenith.png'

      const imagePath = path.join(process.cwd(), 'src', 'templates', 'assets', 'images', imageName)
      const imageBuffer = await fs.readFile(imagePath)
      const imageBase64 = `data:image/png;base64,${imageBuffer.toString('base64')}`

      // 3. Compile HBS template
      const template = compile('views/card_template.hbs')
      const html = template({
        backgroundImage: imageBase64,
        customerName: customerName,
        qrCode: qrCodeBase64,
        expiryDate: expiryDate
      })

      // 4. Launch Puppeteer and take screenshot
      browser = await puppeteer.launch({
        headless: 'new',
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-gpu',
          '--disable-dev-shm-usage',
          '--ignore-certificate-errors',
          '--allow-running-insecure-content'
        ],
        defaultViewport: { width: 1000, height: 630 }
      })

      const page = await browser.newPage()
      await page.setContent(html, { waitUntil: 'networkidle0' })

      const cardBuffer = await page.screenshot({
        type: 'png',
        omitBackground: true
      })

      return cardBuffer
    } catch (error) {
      console.error('Error generating card:', error)
      throw error
    } finally {
      if (browser) await browser.close()
    }
  }
}

module.exports = CardGenerator
