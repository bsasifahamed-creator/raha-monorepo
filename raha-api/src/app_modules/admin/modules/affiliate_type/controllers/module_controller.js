const affiliateTypeController = require('express').Router()
const { MC_MODULE_PERMISSION } = require('../constants/module_constants')
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

// Middleware
const AdminMW = require('../../../middleware')
const { addPermissionMW, listPermissionMW, updatePermissionMW, deletePermissionMW } =
  AdminMW.adminPermissionMW(MC_MODULE_PERMISSION)

// Services
const list_data_service = require('../services/list_data_service')
const insert_data_service = require('../services/insert_data_service')
const delete_data_service = require('../services/delete_data_service')
const toggle_active_service = require('../services/toggle_active_service')
const list_data_general_service = require('../services/list_data_general_service')

/**
 * List Affiliate Types
 * @param {Number} limit
 * @param {Number} skip
 * @param {string} searchText
 */
affiliateTypeController.get(
  '/list',
  // listPermissionMW, // TODO: Add permission
  asyncHandler(async (req, res) => {
    const result = await list_data_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * List General Affiliate Types
 * @param {Number} limit
 * @param {Number} skip
 */
affiliateTypeController.get(
  '/list_general',
  // listPermissionMW, // TODO: Add permission
  asyncHandler(async (req, res) => {
    const result = await list_data_general_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Add Affiliate Type
 * @param {string} name
 */
affiliateTypeController.post(
  '/insert',
  // addPermissionMW,
  asyncHandler(async (req, res) => {
    const result = await insert_data_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Delete Affiliate Type
 * @param {string} id
 */
affiliateTypeController.post(
  '/delete',
  // deletePermissionMW,
  asyncHandler(async (req, res) => {
    const result = await delete_data_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Toggle Active Affiliate Type
 * @param {string} id
 */
affiliateTypeController.post(
  '/toggle_active',
  // updatePermissionMW,
  asyncHandler(async (req, res) => {
    const result = await toggle_active_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = affiliateTypeController
