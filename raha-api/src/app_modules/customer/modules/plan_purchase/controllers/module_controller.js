const planPurchaseController = require('express').Router()
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

// Services
const insert_data_service = require('../services/insert_data_service')

/**
 * Purchase Plan
 * @param {string} customerId
 * @param {string} planId
 * @param {string} orderId
 */
planPurchaseController.post(
  '/insert',
  asyncHandler(async (req, res) => {
    const customerId = req.user._id
    const result = await insert_data_service({ ...req.body, customerId })
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = planPurchaseController
