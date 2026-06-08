const multer = require('multer')
const multerS3 = require('multer-s3')
const path = require('path')
const fs = require('fs')
//Constants
const {
  // FC_TEMP_FOLDER_NAME,
  AWS_FOLDER_NAME
} = require('../../../app/utility/constants/file_constants')
const { AWS_S3 } = require('../../../config/app_config')
const { s3 } = require('./s3_helper')

const UPLOAD_FOLDER_PATH = 'public/uploads/'
const DEFAULT_FILE_SIZE = 10 * 1024 * 1024 // 10MB
const WHATSAPP_FILE_SIZE = 16 * 1024 * 1024 // 16MB for WhatsApp

const imageFilter = function (req, file, cb) {
  // Allow the request to proceed even without files
  if (!file) {
    return cb(null, true)
  }
  // Accept images only
  if (!file.originalname.match(/\.(jpg|JPG|jpeg|JPEG|png|PNG|gif|GIF)$/)) {
    req.fileValidationError = 'Unsupported Image Type...'
    return cb(new Error('Only image files are allowed!'), false)
  }
  cb(null, true)
}

const documentFilter = (req, file, cb) => {
  const allowedMimeTypes = {
    'image/jpeg': true,
    'image/png': true,
    'image/gif': true,
    'video/mp4': true,
    'application/pdf': true,
    'application/msword': true,
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': true,
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': true,
    'application/vnd.ms-excel': true,
  }

  if (allowedMimeTypes[file.mimetype]) {
    cb(null, true)
  } else {
    cb(
      new Error(
        'Invalid file type. Only images, videos, PDF and DOC files are allowed.'
      ),
      false
    )
  }
}

const whatsappMediaFilter = (req, file, cb) => {
  const allowedMimeTypes = {
    'image/jpeg': true,
    'image/png': true,
    'video/mp4': true,
    'application/pdf': true
  }

  if (allowedMimeTypes[file.mimetype]) {
    cb(null, true)
  } else {
    cb(
      new Error(
        'Invalid file type. WhatsApp only allows images, videos, and PDF files.'
      ),
      false
    )
  }
}

const s3Storage = (s3Instance, bucketName, uploadFolder = '') =>
  multerS3({
    s3: s3Instance || s3,
    bucket: bucketName || AWS_S3.S3_BUCKET_NAME, // change it as per your project requirement
    contentType: multerS3.AUTO_CONTENT_TYPE,
    // acl: "public-read", // storage access type
    metadata: (req, file, cb) => {
      cb(null, { fieldname: file.fieldname })
    },
    key: (req, file, cb) => {
      const fileName =
        uploadFolder +
        '/' +
        Date.now() +
        '_' +
        file.fieldname +
        '_' +
        file.originalname.split(' ').join('_')
      cb(null, fileName)
    }
  })

const localStorage = (uploadFolder = '') => {
  const uploadPath = path.join(UPLOAD_FOLDER_PATH, uploadFolder)
  // const uploadPath = UPLOAD_FOLDER_PATH + uploadFolder
  return multer.diskStorage({
    destination: function (req, file, cb) {
      if (!fs.existsSync(uploadPath)) {
        fs.mkdirSync(uploadPath, { recursive: true })
      }
      cb(null, uploadPath)
    },
    filename: function (req, file, cb) {
      const timestamp = new Date()
        .toISOString()
        .replace(/[-:.]/g, '')
        .substring(6)
      const fileName =
        timestamp +
        Math.random().toString(36).substring(2) +
        path.extname(file.originalname)
      cb(null, fileName)
    }
  })
}

// Generic upload factory
const createUploader = ({
  storage = 'local',
  s3Instance = null,
  bucketName = null,
  filter = documentFilter,
  fileSize = DEFAULT_FILE_SIZE
} = {}) => {
  return (uploadFolder = '') => {
    const storageConfig =
      storage === 's3' && s3Instance
        ? s3Storage(s3Instance, bucketName, uploadFolder)
        : localStorage(uploadFolder)

    return multer({
      storage: storageConfig,
      limits: { fileSize },
      fileFilter: filter
    })
  }
}

// const setUploadFolder = setLocalUploadFolder //s3Storage

// const genericUpload = (customFilter, fileSize = 10000000) => {
//   return (uploadFolder = '') => {
//     return multer({
//       storage: setUploadFolder(uploadFolder),
//       limits: { fileSize },
//       fileFilter: customFilter
//     })
//   }
// }

const createImageUploader = (config = {}) =>
  createUploader({ ...config, filter: imageFilter })

const createDocumentUploader = (config = {}) =>
  createUploader({ ...config, filter: documentFilter })

const createMultipleUploader = (fileNames, uploadDirectory, config = {}) => {
  const upload = createUploader(config)(uploadDirectory)
  return upload.fields(fileNames.map(name => ({ name, maxCount: 10 })))
}

const createWhatsMediaUploader = (config = {}) =>
  createUploader({
    ...config,
    fileSize: WHATSAPP_FILE_SIZE,
    filter: whatsappMediaFilter
  })

// const uploadImage = genericUpload(imageFilter)
// const tempImageFieldNameInFormData = 'image'
// const uploadFolderName = AWS_FOLDER_NAME
// const uploadSingleImageToTempFolder = uploadImage(uploadFolderName).single(
//   tempImageFieldNameInFormData
// )

// const uploadMedia = genericUpload(fileFilter, 16 * 1024 * 1024) // 16MB
// const uploadWhatsappMedia = uploadMedia('whatsapp_template').single('media')

module.exports = {
  createImageUploader,
  createDocumentUploader,
  createMultipleUploader,
  createWhatsMediaUploader
  // uploadSingleImageToTempFolder,
  // uploadWhatsappMedia
}
