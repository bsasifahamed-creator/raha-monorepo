const partnerController = require('express').Router()
const { MC_MODULE_PERMISSION } = require('../constants/module_constants')
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

// Middleware
const AdminMW = require('../../../middleware')
const { addPermissionMW, listPermissionMW, updatePermissionMW, deletePermissionMW } =
  AdminMW.adminPermissionMW(MC_MODULE_PERMISSION)

// Services
const list_data_service = require('../services/list_data_service')
const detail_data_service = require('../services/detail_data_service')
const insert_data_service = require('../services/insert_data_service')
const delete_data_service = require('../services/delete_data_service')
const approve_data_service = require('../services/approve_data_service')
const toggle_active_service = require('../services/toggle_active_service')

/**
 * List Partners
 * @param {Number} limit
 * @param {Number} skip
 * @param {string} searchText
 */
partnerController.get(
  '/list',
  listPermissionMW,
  asyncHandler(async (req, res) => {
    const result = await list_data_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Approve Partner Request
 * @param {Number} limit
 * @param {Number} skip
 * @param {string} id
 */
partnerController.post(
  '/approve',
  listPermissionMW,
  asyncHandler(async (req, res) => {
    const result = await approve_data_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Partner Detail
 * @param {string} id
 */
partnerController.get(
  '/detail',
  listPermissionMW,
  asyncHandler(async (req, res) => {
    const result = await detail_data_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Add Partner
 * @param {string} name
 * @param {Number} tier
 */
partnerController.post(
  '/insert',
  AdminMW.uploadImageMW('image'),
  addPermissionMW,
  asyncHandler(async (req, res) => {
    const result = await insert_data_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Delete Partner
 * @param {string} id
 */
partnerController.post(
  '/delete',
  deletePermissionMW,
  asyncHandler(async (req, res) => {
    const result = await delete_data_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Toggle Active Partner
 * @param {string} id
 */
partnerController.post(
  '/toggle_active',
  updatePermissionMW,
  asyncHandler(async (req, res) => {
    const result = await toggle_active_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = partnerController
