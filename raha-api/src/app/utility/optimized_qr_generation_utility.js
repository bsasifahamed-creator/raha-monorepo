const fs = require('fs').promises
const fsSync = require('fs')
const path = require('path')
const archiver = require('archiver')
const puppeteer = require('puppeteer')
const {
  Worker,
  isMainThread,
  parentPort,
  workerData
} = require('worker_threads')
const generateCouponUrl = require('../../app_modules/admin/modules/coupon/helpers/generate_coupon_url_helper')
const { QRGenerator, QR_TYPES } = require('./generate_qr_code_utility')
const { compile } = require('../../core/utility/helpers/hbs_helper')

const { ASSETS_BASE_URL, UPLOADS_BASE_URL } = require('../../config/app_config')
const configCacheManager = require('../services/config/config_cache_manager')
const { DEFAULT_COUPON_TEMPLATE_PATH } = require('./constants/coupon_constants')
const {
  getFormattedFromWhatsAppNumber
} = require('../../core/utility/string_utility')

class OptimizedQRCodeGenerator extends QRGenerator {
  #options
  #outputDir
  #browser = null
  #maxConcurrentWorkers = 4 // Limit concurrent worker threads

  constructor(options = {}, outputDir = './qr_codes') {
    super({ options, outputDir })
    this.#options = options
    this.#outputDir = outputDir
  }

  // Enhanced browser initialization with retry and timeout
  async initBrowser() {
    const maxRetries = 3
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        if (!this.#browser) {
          this.#browser = await puppeteer.launch({
            headless: 'new',
            args: [
              '--no-sandbox',
              '--disable-setuid-sandbox',
              '--disable-gpu',
              '--disable-dev-shm-usage'
            ],
            defaultViewport: { width: 500, height: 500 },
            timeout: 10000 // 10-second timeout
          })
        }
        return this.#browser
      } catch (error) {
        if (attempt === maxRetries) {
          console.error(
            'Failed to initialize browser after multiple attempts:',
            error
          )
          throw error
        }
        console.warn(
          `Browser initialization attempt ${attempt} failed. Retrying...`
        )
        await new Promise(resolve => setTimeout(resolve, 2000 * attempt))
      }
    }
  }

  // Private helper method to handle Puppeteer-based image generation
  async #generateImageFromHTML(
    htmlContent,
    outputPath,
    screenshotOptions = {}
  ) {
    const browser = await this.initBrowser()
    const page = await browser.newPage()

    const timeout = this.#options.timeout || 30000
    const defaultScreenshotOptions = {
      type: 'png',
      omitBackground: true,
      captureBeyondViewport: false,
      optimizeForSpeed: true
    }

    try {
      // Enhanced error handling and timeout management
      await page.setDefaultTimeout(timeout)

      await page.setContent(htmlContent, {
        waitUntil: 'networkidle0',
        timeout: timeout
      })

      if (outputPath) {
        await page.screenshot({
          ...defaultScreenshotOptions,
          ...screenshotOptions,
          path: outputPath
        })
        return outputPath
      }

      // Return buffer if no outputPath is specified
      return await page.screenshot({
        ...defaultScreenshotOptions,
        ...screenshotOptions
      })
    } catch (error) {
      console.error('Error during image generation:', error)
      throw error
    } finally {
      await page.close()
    }
  }

  async #getCouponTemplateContext({
    couponCode,
    qrCodeBase64,
    appConfig,
    serialNumber
  }) {
    return {
      phoneNumber: getFormattedFromWhatsAppNumber(
        appConfig.whatsapp?.phoneNumber
      ),
      couponCode: couponCode.toUpperCase(),
      serialNumber: serialNumber,
      qrUrl: qrCodeBase64,
      // qrUrl: qrCodePath
      //   ? `data:image/png;base64,${fsSync.readFileSync(qrCodePath).toString('base64')}`
      //   : '',
      baseURL: ASSETS_BASE_URL
    }
  }

  // Enhanced single QR code generation with optional templating
  async generateAndSave(coupon, options = {}) {
    const appConfig = await configCacheManager.getConfig()
    const templateCompiler = options.isQrOnly
      ? null
      : compile(options.templatePath || DEFAULT_COUPON_TEMPLATE_PATH)
    const imagePath = await this.generateSingleQRCode(
      coupon,
      templateCompiler,
      options.isQrOnly
        ? undefined
        : {
            outputPath: this.#outputDir + '/' + coupon.title + '.png'
          },
      appConfig
    )
    return imagePath
  }

  // Improved QR code generation with more robust error handling
  async generateSingleQRCode(
    coupon,
    templateCompiler,
    options = {},
    appConfig = {}
  ) {
    try {
      if (!appConfig.whatsapp?.phoneNumber) {
        throw new Error('WhatsApp phone number not found in configuration.')
      }

      // Generate QR code
      const qrCodeOptions = {
        ...this.#options,
        type: QR_TYPES.BASE64
        // outputDir: this.#outputDir,
        // filename: `qr_${coupon.code}.png`
      }

      if (templateCompiler) {
        const qrCodeBase64 = await this.generate(
          generateCouponUrl({
            text: coupon.code,
            phoneNumber: appConfig.whatsapp?.phoneNumber
          }),
          qrCodeOptions
        )

        const templateContext = await this.#getCouponTemplateContext({
          couponCode: coupon.code,
          serialNumber: coupon.title,
          qrCodeBase64: qrCodeBase64,
          appConfig
        })
        const html = templateCompiler(templateContext)
        return await this.#generateImageFromHTML(html, options?.outputPath)
      }

      qrCodeOptions.type = QR_TYPES.PNG
      qrCodeOptions.outputDir = options.outputPath || this.#outputDir
      qrCodeOptions.filename = `qr_${coupon.title}.png`
      const qrCodePath = await this.generate(
        generateCouponUrl({
          text: coupon.code,
          phoneNumber: appConfig.whatsapp?.phoneNumber
        }),
        qrCodeOptions
      )

      return qrCodePath
    } catch (error) {
      console.error(`QR Code Generation Error for ${coupon.code}:`, error)
      throw error
    }
  }

  // Improved batch generation with better concurrency and streaming
  // if templatePath is provided then it will be used else only qr codes will be generated
  async batchGenerateQRCodes(coupons, templatePath) {
    await fs.mkdir(this.#outputDir, { recursive: true })

    const batchId = `batch_${Date.now()}`
    const batchDir = path.join(this.#outputDir, batchId)
    await fs.mkdir(batchDir, { recursive: true })

    const appConfig = await configCacheManager.getConfig()

    const workers = []
    const chunkSize = Math.ceil(coupons.length / this.#maxConcurrentWorkers)
    return new Promise((resolve, reject) => {
      // Split coupons into chunks for parallel processing
      for (let i = 0; i < this.#maxConcurrentWorkers; i++) {
        const start = i * chunkSize
        const end = start + chunkSize
        const workerCoupons = coupons.slice(start, end)

        if (workerCoupons.length > 0) {
          const worker = new Worker(__filename, {
            workerData: {
              coupons: workerCoupons,
              batchDir,
              templatePath, //coupon/qr-template-image.hbs
              workerId: i,
              appConfig: appConfig
            }
          })

          workers.push(worker)
        }
      }

      const results = []
      let completedWorkers = 0

      workers.forEach(worker => {
        worker.on('message', result => {
          results.push(result)
          completedWorkers++

          if (completedWorkers === workers.length) {
            // Combine results and create final zip
            this.#combineAndZipResults(results, batchDir)
              .then(finalZipPath => {
                resolve({
                  success: true,
                  batchId: batchId,
                  zipPath: finalZipPath,
                  summary: results.reduce(
                    (acc, curr) => ({
                      total: acc.total + curr.summary.total,
                      generated: acc.generated + curr.summary.generated
                    }),
                    { total: 0, generated: 0 }
                  )
                })
              })
              .catch(reject)
          }
        })

        worker.on('error', reject)
      })
    })
  }

  // New method to combine results from different workers
  async #combineAndZipResults(results, batchDir) {
    const finalZipPath = path.join(batchDir, 'qr_codes.zip')
    const archive = archiver('zip', {
      zlib: { level: 9 },
      highWaterMark: 1024 * 1024 * 16 // 16MB buffer
    })
    const zipStream = fsSync.createWriteStream(finalZipPath)

    return new Promise((resolve, reject) => {
      archive.on('error', reject)
      zipStream.on('close', async () => {
        try {
          // Cleanup individual QR code files and directory after zipping ---> moved to controller after zip
          // await this.#cleanupIndividualFiles(results)
          resolve(finalZipPath)
        } catch (cleanupError) {
          console.warn('Error during file cleanup:', cleanupError)
          resolve(finalZipPath)
        }
      })

      archive.pipe(zipStream)

      results.forEach(result => {
        result.processedFiles.forEach(filePath => {
          archive.file(filePath, {
            name: path.basename(filePath)
          })
        })
      })

      archive.finalize()
    })
  }

  async #cleanupIndividualFiles(results) {
    const filesToRemove = results.flatMap(result => result.processedFiles)

    for (const filePath of filesToRemove) {
      try {
        await fs.unlink(filePath)
        console.log(`Removed individual QR code file: ${filePath}`)
      } catch (error) {
        console.warn(`Failed to remove file ${filePath}:`, error)
      }
    }
  }

  // Cleanup method with improved error handling
  async cleanupBatch(batchId, maxAge = 24 * 60 * 60 * 1000) {
    const batchPath = path.join(this.#outputDir, batchId)
    const stats = await fs.stat(batchPath)
    const currentTime = Date.now()

    if (currentTime - stats.mtime.getTime() > maxAge) {
      try {
        await fs.rm(batchPath, { recursive: true, force: true })
        console.log(`Cleaned up batch ${batchId}`)
      } catch (error) {
        console.warn(`Cleanup failed for batch ${batchId}:`, error)
      }
    }
  }
}

// Worker thread logic remains similar to previous implementation
if (!isMainThread) {
  const { coupons, batchDir, templatePath, workerId, appConfig } = workerData

  async function processBatch() {
    const templateCompiler = templatePath ? compile(templatePath) : null
    const generator = new OptimizedQRCodeGenerator()

    const processedFiles = []

    try {
      for (const [index, coupon] of coupons.entries()) {
        try {
          const imageBuffer = await generator.generateSingleQRCode(
            coupon,
            templateCompiler,
            templatePath
              ? undefined
              : {
                  outputPath: batchDir
                },
            appConfig
          )
          let imagePath
          if (templateCompiler) {
            imagePath = path.join(
              batchDir,
              `${workerId}_qr_${index + 1}_${coupon.title}.png`
            )
            fsSync.writeFileSync(imagePath, imageBuffer)
          } else {
            imagePath = imageBuffer
          }
          processedFiles.push(imagePath)
        } catch (couponError) {
          console.error(
            `Worker ${workerId} failed to process coupon ${coupon.title}:`,
            couponError
          )
        }
      }

      parentPort.postMessage({
        success: true,
        processedFiles,
        summary: {
          total: coupons.length,
          generated: processedFiles.length
        }
      })
    } catch (error) {
      parentPort.postMessage({
        success: false,
        error: error.message
      })
    }
  }

  processBatch()
}

module.exports = OptimizedQRCodeGenerator
