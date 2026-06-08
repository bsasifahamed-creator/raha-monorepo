const customerController = require('express').Router()
const { MC_MODULE_PERMISSION } = require('../constants/module_constants')
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

// Middleware
const AdminMW = require('../../../middleware')
const { listPermissionMW } = AdminMW.adminPermissionMW(MC_MODULE_PERMISSION)

// Services
const list_data_service = require('../services/list_data_service')
const detail_data_service = require('../services/detail_data_service')

/**
 * List Customer
 * @param {Number} limit
 * @param {Number} skip
 * @param {string} searchText
 */
customerController.get(
  '/list',
  listPermissionMW,
  asyncHandler(async (req, res) => {
    const result = await list_data_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Get Customer Detail
 * @param {string} id
 */
customerController.get(
  '/detail',
  listPermissionMW,
  asyncHandler(async (req, res) => {
    const result = await detail_data_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = customerController
