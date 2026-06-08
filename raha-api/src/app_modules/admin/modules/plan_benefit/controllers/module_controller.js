// Constants
const { MC_MODULE_PERMISSION } = require('../constants/module_constants')
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')

const planBenefitController = require('express').Router()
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

/**
 * List Plan Benefits
 * @param {Number} limit
 * @param {Number} skip
 * @param {string} searchText
 */
planBenefitController.get(
  '/list',
  listPermissionMW,
  asyncHandler(async (req, res) => {
    const result = await list_data_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Plan Benefit Detail
 * @param {string} id
 */
planBenefitController.get(
  '/detail',
  listPermissionMW,
  asyncHandler(async (req, res) => {
    const result = await detail_data_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Add Plan Benefit
 * @param {string} name
 * @param {Number} tier
 */
planBenefitController.post(
  '/insert',
  addPermissionMW,
  asyncHandler(async (req, res) => {
    const result = await insert_data_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Delete Plan Benefit
 * @param {string} id
 */
planBenefitController.post(
  '/delete',
  deletePermissionMW,
  asyncHandler(async (req, res) => {
    const result = await delete_data_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Toggle Active Plan Benefit
 * @param {string} id
 */
planBenefitController.post(
  '/toggle_active',
  updatePermissionMW,
  asyncHandler(async (req, res) => {
    const result = await toggle_active_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = planBenefitController
