const planPurchaseController = require('express').Router()
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

// Services
const list_data_service = require('../services/list_data_service')
const insert_data_service = require('../services/insert_data_service')
const detail_data_service = require('../services/detail_data_service')

/**
 * List Plan Purchase
 * @param {Number} limit
 * @param {Number} skip
 * @param {string} searchText
 */
planPurchaseController.get(
  '/list',
  asyncHandler(async (req, res) => {
    const affiliateId = req.user?._id
    const result = await list_data_service({ ...req.query, affiliateId })
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Add New Plan Purchase
 * @param {string} fullName
 * @param {string} phoneNumber
 */
planPurchaseController.post(
  '/insert',
  asyncHandler(async (req, res) => {
    const affiliateId = req.user._id
    const result = await insert_data_service({ ...req.body, affiliateId })
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Get Plan Purchase Detail
 * @param {string} id
 */
planPurchaseController.get(
  '/detail',
  asyncHandler(async (req, res) => {
    const result = await detail_data_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = planPurchaseController
