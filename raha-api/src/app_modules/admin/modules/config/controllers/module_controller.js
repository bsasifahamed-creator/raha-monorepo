//constants
const {
  MC_MODULE_NAME,
  MC_MODULE_PERMISSION
} = require('../constants/module_constants')
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

const { adminPermissionMW } = require('../../../middleware')
const {
  addPermissionMW,
  listPermissionMW,
  updatePermissionMW,
  deletePermissionMW
} = adminPermissionMW(MC_MODULE_PERMISSION)

const configRouter = require('express').Router()

const {
  createMultipleUploader
} = require('../../../../../core/utility/helpers/multer_helper')

//services
const list_data_service = require('../services/list_data_service')
const insert_data_service = require('../services/insert_data_service')
const detail_data_service = require('../services/detail_data_service')
const delete_data_service = require('../services/delete_data_service')
const toggle_active_data_service = require('../services/toggle_active_data_service')
const list_data_general_service = require('../services/list_data_general_service')
const { FC_CONFIG_FOLDER_NAME } = require('../../../../../app/utility/constants/file_constants')

const multipleFileUpload = createMultipleUploader(
  ['couponTemplateLogo'],
  FC_CONFIG_FOLDER_NAME
  // {
  //   storage: 's3',  // or 'local'
  //   s3Instance: s3, // your s3 instance
  //   bucketName: AWS_S3.S3_BUCKET_NAME
  // }
)

// list service
configRouter.get(
  '/list',
  [listPermissionMW],
  asyncHandler(async (req, res) => {
    res.status(MC_SUCCESS_STATUS_CODE).send(await list_data_service(req.query))
  })
)

// detail service
configRouter.get(
  '/detail',
  [listPermissionMW],
  asyncHandler(async (req, res) => {
    res
      .status(MC_SUCCESS_STATUS_CODE)
      .send(await detail_data_service(req.query))
  })
)

// insert service
configRouter.post(
  '/insert',
  [multipleFileUpload, addPermissionMW],
  asyncHandler(async (req, res) => {
    const files = req.files || {}
    const couponTemplateLogo =
      files['couponTemplateLogo']?.[0]?.filename || null

    const filePaths = {
      couponTemplateLogo: couponTemplateLogo
        ? `/${FC_CONFIG_FOLDER_NAME}/${couponTemplateLogo}`
        : ''
    }
    req.body.couponTemplateLogo = filePaths.couponTemplateLogo
    res.status(MC_SUCCESS_STATUS_CODE).send(await insert_data_service(req.body))
  })
)

// delete service
configRouter.post(
  '/delete',
  [deletePermissionMW],
  asyncHandler(async (req, res) => {
    res.status(MC_SUCCESS_STATUS_CODE).send(await delete_data_service(req.body))
  })
)

// Toggle active service
configRouter.post(
  '/toggle_active',
  [updatePermissionMW],
  asyncHandler(async (req, res) => {
    res
      .status(MC_SUCCESS_STATUS_CODE)
      .send(await toggle_active_data_service(req.body))
  })
)

// list General service
configRouter.get(
  '/list_general',
  [listPermissionMW],
  asyncHandler(async (req, res) => {
    res
      .status(MC_SUCCESS_STATUS_CODE)
      .send(await list_data_general_service(req.query))
  })
)

module.exports = configRouter
