// Constants
const { MC_MODULE_PERMISSION } = require('../constants/module_constants')
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')

const categoryController = require('express').Router()
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

// Middlewares
const AdminMW = require('../../../middleware')
const { addPermissionMW, listPermissionMW, updatePermissionMW, deletePermissionMW } =
  AdminMW.adminPermissionMW(MC_MODULE_PERMISSION)

// Services
const list_data_service = require('../services/list_data_service')
const detail_data_service = require('../services/detail_data_service')
const insert_data_service = require('../services/insert_data_service')
const delete_data_service = require('../services/delete_data_service')
const toggle_active_service = require('../services/toggle_active_service')
const list_data_general_service = require('../services/list_data_general_service')

/**
 * List Categories
 * @param {Number} limit
 * @param {Number} skip
 * @param {string} searchText
 */
categoryController.get(
  '/list',
  listPermissionMW,
  asyncHandler(async (req, res) => {
    const result = await list_data_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * List General Categories
 * @param {Number} limit
 * @param {Number} skip
 * @param {string} searchText
 */
categoryController.get(
  '/list_general',
  listPermissionMW,
  asyncHandler(async (req, res) => {
    const result = await list_data_general_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Category Detail
 * @param {string} id
 */
categoryController.get(
  '/detail',
  listPermissionMW,
  asyncHandler(async (req, res) => {
    const result = await detail_data_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Add Category
 * @param {string} name
 * @param {Number} tier
 */
categoryController.post(
  '/insert',
  AdminMW.uploadImageMW('image'),
  addPermissionMW,
  asyncHandler(async (req, res) => {
    const result = await insert_data_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Delete Category
 * @param {string} id
 */
categoryController.post(
  '/delete',
  deletePermissionMW,
  asyncHandler(async (req, res) => {
    const result = await delete_data_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Toggle Active Category
 * @param {string} id
 */
categoryController.post(
  '/toggle_active',
  updatePermissionMW,
  asyncHandler(async (req, res) => {
    const result = await toggle_active_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = categoryController
