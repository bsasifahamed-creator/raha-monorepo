const checkRequestStatusService = require('../../app/services/request_failled/sv_check_request_failled')
const {
  FC_WHATSAPP_TEMPLATE_FOLDER_NAME,
  FC_IMAGE_FOLDER_NAME,
  FC_TEMP_FOLDER_NAME
} = require('../../app/utility/constants/file_constants')
const insertFailedRequest = require('../../core/services/insert_failed_request')
const AuthTokenError = require('../../core/utility/errors/AuthTokenError')
const {
  createImageUploader,
  createWhatsMediaUploader,
  createDocumentUploader
} = require('../../core/utility/helpers/multer_helper')

const INVALID_TOKEN_ERROR = 'Invalid Token'
const IP_BLOCKED_ERROR = 'Blocked, Please contact support'
const FILE_UPLOAD_FAILED_ERROR = 'File upload failed'

const CLIENT_TYPES = {
  Android: 'App (Android)',
  iPhone: 'App (iOS)',
  Chrome: 'Web (Chrome)',
  Firefox: 'Web (Firefox)',
  Safari: 'Web (Safari)',
  MSIE: 'Web (Internet Explorer)',
  Trident: 'Web (Internet Explorer)',
  Edg: 'Web (Edge)'
}

class BaseModuleMiddleware {
  constructor(
    accessTokenHeaderKey,
    generalTokenHeaderKey,
    generalTokenHeaderValue,
    checkRequestFailed
  ) {
    this.accessTokenHeaderKey = accessTokenHeaderKey
    this.generalTokenHeaderKey = generalTokenHeaderKey
    this.generalTokenHeaderValue = generalTokenHeaderValue
    this.checkRequestFailed = checkRequestFailed
    this.baseUrlCache = new Map()
    this.middleURL = process.env.PATH_URL || ''
    this.isS3Enabled = process.env.S3_FILE_UPLOAD_ENABLED === 'true'
    this.s3BaseUrl = process.env.S3_BUCKET_BASE_URL
  }

  getTokenFromHeader(req, tokenHeaderKey) {
    const tokenValue = req.headers[tokenHeaderKey] || req.headers[tokenHeaderKey.toLowerCase()]
    return tokenValue ? tokenValue.split('Bearer ')[1] : ''
  }

  async checkForFailedRequestAndInsert(ip_address) {
    const isIpAddressBelowMaxLimit = await checkRequestStatusService.check({
      ip_address
    })
    if (!isIpAddressBelowMaxLimit) {
      await insertFailedRequest(ip_address)
    }
    return isIpAddressBelowMaxLimit
  }

  async checkGeneralToken(userProvidedToken, ip_address) {
    if (this.checkRequestFailed) {
      await this.checkForFailedRequestAndInsert(ip_address)
    }
    if (userProvidedToken === this.generalTokenHeaderValue) {
      return true
    }
    await insertFailedRequest(ip_address)
    return false
  }

  async checkProfileToken(ip_address, token) {
    return { message: '', userFound: false, user: {}, accessToken: '' }
  }

  getClientIdentity(userAgent) {
    for (const [key, value] of Object.entries(CLIENT_TYPES)) {
      if (userAgent.includes(key)) {
        return value
      }
    }
    return 'Other'
  }

  getBaseUrl(req) {
    const host = req.headers.host
    let baseUrl = this.baseUrlCache.get(host)
    if (!baseUrl) {
      baseUrl = this.isS3Enabled
        ? this.s3BaseUrl
        : `${req.protocol}://${host}${this.middleURL}/uploads`
      this.baseUrlCache.set(host, baseUrl)
    }
    return baseUrl
  }

  generalRouteMW = async (req, res, next) => {
    const ip_address = req.headers['x-forwarded-for'] || req.connection.remoteAddress
    const isIpAddressBelowMaxLimit = await this.checkForFailedRequestAndInsert(ip_address)
    if (isIpAddressBelowMaxLimit) {
      const isTokenCorrect = await this.checkGeneralToken(
        this.getTokenFromHeader(req, this.generalTokenHeaderKey),
        ip_address
      )
      if (isTokenCorrect) {
        req.ip_address = ip_address
        return next()
      }
    }
    next(INVALID_TOKEN_ERROR)
  }

  // uploadTempImage = (req, res, next) => {
  //   uploadSingleImageToTempFolder(req, res, err => {
  //     if (err || (!req.file && req.id === '')) {
  //       return next(FILE_UPLOAD_FAILED_ERROR)
  //     }
  //     if (req.file?.filename || req.file?.key)
  //       req.body.uploadedImage = `/images/${req.file?.filename}` // req.file?.key;
  //     next()
  //   })
  // }

  uploadImageMW = (fieldName = 'image', uploadDirectory = FC_IMAGE_FOLDER_NAME) => {
    return (req, res, next) => {
      const uploader = createImageUploader()(uploadDirectory).single(fieldName)

      uploader(req, res, err => {
        if (err || (!req.file && req.id === '')) {
          return next(new Error('FILE_UPLOAD_FAILED_ERROR'))
        }

        if (req.file?.filename || req.file?.key) {
          req.body.uploadedImage = `/${uploadDirectory}/${req.file?.filename || req.file?.key}`
        }

        next()
      })
    }
  }

  uploadFileMW = (fieldName = 'file', uploadDirectory = FC_TEMP_FOLDER_NAME) => {
    return (req, res, next) => {
      const uploader = createDocumentUploader()(uploadDirectory).single(fieldName)

      uploader(req, res, err => {
        if (err || (!req.file && req.id === '')) {
          return next(new Error('FILE_UPLOAD_FAILED_ERROR'))
        }

        if (req.file?.filename || req.file?.key) {
          req.body.uploadedImage = `/${uploadDirectory}/${req.file?.filename || req.file?.key}`
          req.body.originalFileName = req.file.originalname
        }

        next()
      })
    }
  }

  // uploadWhatsappMediaMW = (req, res, next) => {
  //   uploadWhatsappMedia(req, res, err => {
  //     if (err || (!req.file && req.id === '')) {
  //       return next(FILE_UPLOAD_FAILED_ERROR)
  //     }
  //     if (req.file?.filename || req.file?.key)
  //       req.body.media = `/whatsapp_template/${req.file?.filename}` // req.file?.key;
  //     next()
  //   })
  // }
  uploadWhatsappMediaMW = (config = {}, uploadDirectory = FC_WHATSAPP_TEMPLATE_FOLDER_NAME) => {
    return (req, res, next) => {
      const uploader = createWhatsMediaUploader(config)(uploadDirectory).single('media')

      uploader(req, res, err => {
        if (err || (!req.file && req.id === '')) {
          return next(new Error('FILE_UPLOAD_FAILED_ERROR'))
        }

        if (req.file?.filename || req.file?.key) {
          // Use the key for S3 uploads, filename for local storage
          req.body.media = `/${uploadDirectory}/${req.file?.filename || req.file?.key}`
        }

        next()
      })
    }
  }

  profileRouteMW = async (req, _res, next) => {
    try {
      const ip_address = req.headers['x-forwarded-for'] || req.connection.remoteAddress
      const isIpAddressBelowMaxLimit = await checkRequestStatusService.check({
        ip_address
      })
      if (isIpAddressBelowMaxLimit) {
        const checkTokenResponse = await this.checkProfileToken(
          ip_address,
          this.getTokenFromHeader(req, this.accessTokenHeaderKey)
        )
        if (checkTokenResponse.userFound) {
          Object.assign(req, {
            ip_address,
            user: checkTokenResponse.user,
            isSuperUser: checkTokenResponse.isSuperUser,
            accessToken: checkTokenResponse.accessToken
          })
          return next()
        }
        return next(new AuthTokenError('User Not Found'))
      }
      return next(IP_BLOCKED_ERROR)
    } catch (error) {
      return next(new AuthTokenError())
    }
  }

  configMiddleware = (req, res, next) => {
    req.customConfig = {
      baseUrl: this.getBaseUrl(req),
      clientIdentity: {
        userAgent: req.headers['user-agent'],
        clientType: this.getClientIdentity(req.headers['user-agent'])
      }
    }
    next()
  }
}

module.exports = BaseModuleMiddleware
