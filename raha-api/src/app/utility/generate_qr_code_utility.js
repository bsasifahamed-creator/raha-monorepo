// qrModule.js
const QRCode = require("qrcode")
const crypto = require("crypto")
const fsPromises = require("fs").promises
const fs = require("fs")  // Add regular fs for streams
const path = require("path")
const archiver = require("archiver") // Add this dependency

// Constants
const QR_TYPES = Object.freeze({
  SVG: "svg",
  BASE64: "base64",
  BUFFER: "buffer",
  PNG: "png",
  ZIP: "zip"
})

const DEFAULT_OPTIONS = Object.freeze({
  errorCorrectionLevel: "H",
  type: QR_TYPES.SVG,
  quality: 0.92,
  margin: 1,
  color: {
    dark: "#000000",
    light: "#ffffff"
  },
  width: 300
})

// Type mapping for performance
const TYPE_GENERATORS = Object.freeze({
  [QR_TYPES.SVG]: QRCode.toString,
  [QR_TYPES.BASE64]: QRCode.toDataURL,
  [QR_TYPES.BUFFER]: QRCode.toBuffer,
  [QR_TYPES.PNG]: async (data, options) => {
    const outputPath =
      options.outputPath ||
      path.join(options.outputDir || ".", options.filename || "qr-code.png")
    await QRCode.toFile(outputPath, data, {
      ...options,
      type: "png"
    })
    return outputPath
  }
})

/**
 * QR Code Generator Class
 */
class QRGenerator {
  #options
  #outputDir

  /**
   * @param {Object} [config={}]
   * @param {Object} [config.options={}] - Default QR generation options
   * @param {string} [config.outputDir='qr_codes'] - Default output directory
   */
  constructor({ options = {}, outputDir = "qr_codes" } = {}) {
    this.#options = { ...DEFAULT_OPTIONS, ...options }
    this.#outputDir = outputDir
  }

  /**
   * Generates a QR code
   * @param {string} data - Content to encode
   * @param {Object} [customOptions={}] - Override default options
   * @returns {Promise<string|Buffer>} Generated QR code
   */
  async generate(data, customOptions = {}) {
    const validatedData = this.#validateData(data)
    const options = { ...this.#options, ...customOptions }
    const generator = TYPE_GENERATORS[options.type]

    if (!generator) {
      throw new Error(`Unsupported output type: ${options.type}`)
    }

    try {
      if (options.type === QR_TYPES.PNG) {
        options.outputDir = options.outputDir || this.#outputDir
        fsPromises.mkdir(options.outputDir, { recursive: true })
        if (!options.filename) {
          options.filename = this.#generateFilename(validatedData, "png")
        }
      }
      return await generator(validatedData, options)
    } catch (error) {
      throw new Error(`QR generation failed: ${error.message}`)
    }
  }

  /**
   * Generates and saves a QR code to file
   * @param {string} data - Content to encode
   * @param {Object} [options={}] - Generation and save options
   * @returns {Promise<Object>} Result object with file path
   */
  async generateAndSave(data, options = {}) {
    const fullOptions = {
      ...this.#options,
      ...options,
      outputDir: options.outputDir || this.#outputDir
    }

    try {
      const qrCode = await this.generate(data, fullOptions)
      const filepath =
        fullOptions.type === QR_TYPES.PNG
          ? qrCode
          : await this.saveToFile(qrCode, fullOptions)
      return {
        success: true,
        data: filepath
      }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  /**
   *
   * @param {Array<string>} files
   * @param {string} zipName
   *
   * */
  async createZipArchive(files, zipName = "qr_codes.zip") {
    return new Promise((resolve, reject) => {

      fsPromises.mkdir(this.#outputDir, { recursive: true })

      const zipPath = path.join(this.#outputDir, zipName)
      const output = fs.createWriteStream(zipPath)
      const archive = archiver("zip", {
        zlib: { level: 9 } // Maximum compression
      })

      output.on("close", () => resolve(zipPath))
      output.on("error", reject)
      archive.on("error", err => reject(err))

      archive.pipe(output)

      // Add each file to the archive
      files.forEach(file => {
        archive.file(file, { name: path.basename(file) })
      })

      archive.finalize()
    })
  }

  /**
   * Batch generates QR codes and saves them to a zip file
   * @param {Array<{data: string, options?: Object}>} items
   * @param {Object} [zipOptions={}] - Zip file options
   * @returns {Promise<Object>} Result object with zip file path and summary
   */
  async batchGenerateToZip(items, zipOptions = {}) {
    try {
      // First generate all QR codes as PNG files
      const generatedFiles = await Promise.all(
        items.map(async ({ data, options = {} },index) => {
          const fullOptions = {
            ...this.#options,
            ...options,
            type: QR_TYPES.PNG,
            outputDir: this.#outputDir,
            filename: `qr_${index + 1}_${Date.now()}.png`
          }
          return this.generate(data, fullOptions)
        })
      )

      // Create zip file containing all generated QR codes
      const zipName = zipOptions.filename || `qr_codes_${Date.now()}.zip`
      const zipPath = await this.createZipArchive(generatedFiles, zipName)

      // Optionally cleanup individual PNG files
      if (zipOptions.cleanup !== false) {
        await Promise.all(
          generatedFiles.map(file => fsPromises.unlink(file).catch(() => {}))
        )
      }

      return {
        success: true,
        zipPath,
        summary: {
          total: items.length,
          generated: generatedFiles.length
        }
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      }
    }
  }


  /**
   * Batch generates QR codes
   * @param {Array<{data: string, options?: Object}>} items
   * @returns {Promise<Array>} Array of results
   */
  async batchGenerate(items,options = {}) {
    if (options.type === QR_TYPES.ZIP) {
      return this.batchGenerateToZip(items, options)
    }

    const generateItem = async ({ data, options = {} }) => {
      try {
        const fullOptions = { ...this.#options, ...options };
        const result = await this.generate(data, fullOptions);
        return {
          success: true,
          data,
          result,
          type: fullOptions.type
        };
      } catch (error) {
        return { success: false, data, error: error.message };
      }
    };

    return Promise.all(items.map(generateItem));
  }

  /**
   * Batch generates and saves QR codes
   * @param {Array<{data: string, options?: Object}>} items
   * @returns {Promise<Array>} Array of results with file paths
   */
  async batchGenerateAndSave(items) {
    const results = await Promise.all(
      items.map(async ({ data, options = {} }) => {
        try {
          const result = await this.generateAndSave(data, options);
          return { ...result, data };
        } catch (error) {
          return { success: false, data, error: error.message };
        }
      })
    );

    return {
      successful: results.filter(r => r.success),
      failed: results.filter(r => !r.success),
      summary: {
        total: results.length,
        succeeded: results.filter(r => r.success).length,
        failed: results.filter(r => !r.success).length
      }
    };
  }

  /**
   * Saves QR code to file
   * @param {string|Buffer} qrCode - Generated QR code
   * @param {Object} [options={}] - Save options
   * @returns {Promise<Object>} Result object with file path
   */
  async saveToFile(qrCode, options = {}) {
    const {
      outputDir = this.#outputDir,
      filename,
      type = this.#options.type
    } = options

    try {
      await fs.mkdir(outputDir, { recursive: true })

      const actualFilename =
        filename || this.#generateFilename(qrCode, type)
      const filePath = path.join(outputDir, actualFilename)

      await fs.writeFile(filePath, qrCode)
      return filePath
    } catch (error) {
      throw new Error(`Failed to save QR code: ${error.message}`)
    }
  }

  /**
   * Estimates QR code properties
   * @param {string} data - Content to encode
   * @returns {Object} Estimation result
   */
  estimateProperties(data) {
    const length = this.#validateData(data).length

    // Lookup table for quick estimation
    const ESTIMATION_TABLE = [
      { maxLength: 25, version: 1, errorCorrection: "H", complexity: "Low" },
      { maxLength: 47, version: 2, errorCorrection: "Q", complexity: "Low" },
      { maxLength: 77, version: 3, errorCorrection: "M", complexity: "Medium" },
      {
        maxLength: 114,
        version: 4,
        errorCorrection: "M",
        complexity: "Medium"
      },
      { maxLength: 154, version: 5, errorCorrection: "L", complexity: "High" }
    ]

    const estimation = ESTIMATION_TABLE.find((e) => length <= e.maxLength) || {
      version: Math.ceil(length / 100) + 5,
      errorCorrection: "L",
      complexity: "Very High"
    }

    return {
      ...estimation,
      dataLength: length,
      estimatedDataBits: length * 8
    }
  }

  /**
   * Updates default options
   * @param {Object} newOptions - New options to merge
   */
  updateOptions(newOptions) {
    this.#options = { ...this.#options, ...newOptions }
  }

  /**
   * Sets output directory
   * @param {string} dir - New output directory
   */
  setOutputDir(dir) {
    this.#outputDir = dir
  }

  // Private methods
  #validateData(data) {
    if (!data || typeof data !== "string") {
      throw new Error("Invalid QR code data. Must be a non-empty string.")
    }
    return data.trim()
  }

  #generateFilename(data, extension) {
    const hash = crypto.createHash("md5").update(data).digest("hex")
    return `qr_${hash}_${Date.now()}.${extension}`
  }
}

// Create a singleton instance
const qrGenerator = new QRGenerator()

module.exports = {
  QRGenerator,
  qrGenerator,
  QR_TYPES
}
