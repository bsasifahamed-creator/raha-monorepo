//constants
const {
  MC_MODULE_NAME,
  MC_MODULE_PERMISSION
} = require('../constants/module_constants')
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')

const adminUserController = require('express').Router()
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

//middlewares
const AdminMW = require('../../../middleware')

//services
const list_data_service = require('../services/list_data_service')
const insert_data_service = require('../services/insert_data_service')
const delete_data_service = require('../services/delete_data_service')
const check_email_service = require('../services/check_email_service')
const toggle_active_service = require('../services/toggle_active_service')
const { FC_IMAGE_FOLDER_NAME } = require('../../../../../app/utility/constants/file_constants')

adminUserController.get(
  '/list',
  AdminMW.checkSuperUserRoute,
  asyncHandler(async (req, res) => {
    const result = await list_data_service(req.query, req.user._id)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

adminUserController.post(
  '/insert',
  AdminMW.uploadImageMW('image', FC_IMAGE_FOLDER_NAME),
  AdminMW.checkSuperUserRoute,
  asyncHandler(async (req, res) => {
    const result = await insert_data_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

adminUserController.post(
  '/delete',
  AdminMW.checkSuperUserRoute,
  asyncHandler(async (req, res) => {
    const result = await delete_data_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

adminUserController.post(
  '/check_email',
  asyncHandler(async (req, res) => {
    const result = await check_email_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

adminUserController.post(
  '/toggle_active',
  AdminMW.checkSuperUserRoute,
  asyncHandler(async (req, res) => {
    const result = await toggle_active_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = adminUserController
