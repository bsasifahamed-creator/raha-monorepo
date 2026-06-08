const affiliateController = require('express').Router()
const { MC_MODULE_PERMISSION } = require('../constants/module_constants')
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

// Middleware
const AdminMW = require('../../../middleware')
const { listPermissionMW, updatePermissionMW } = AdminMW.adminPermissionMW(MC_MODULE_PERMISSION)

// Services
const list_data_service = require('../services/list_data_service')
const toggle_active_service = require('../services/toggle_active_service')
const list_data_general_service = require('../services/list_data_general_service')

// List Affiliate
affiliateController.get(
  '/list',
  listPermissionMW,
  asyncHandler(async (req, res) => {
    const result = await list_data_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * List General Affiliates
 * @param {Number} limit
 * @param {Number} skip
 */
affiliateController.get(
  '/list_general',
  listPermissionMW,
  asyncHandler(async (req, res) => {
    const result = await list_data_general_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Toggle Active Affiliate
 * @param {string} id
 */
affiliateController.post(
  '/toggle_active',
  updatePermissionMW,
  asyncHandler(async (req, res) => {
    const result = await toggle_active_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = affiliateController
