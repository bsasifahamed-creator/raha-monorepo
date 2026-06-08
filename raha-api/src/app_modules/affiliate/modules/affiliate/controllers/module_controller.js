const affiliateController = require('express').Router()
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

// Services
const insert_data_service = require('../services/insert_data_service')

/**
 * Add Affiliate
 * @param {string} name
 * @param {string} phoneNumber
 * @param {string} location
 * @param {string} tlNumber
 */
affiliateController.post(
  '/insert',
  asyncHandler(async (req, res) => {
    const result = await insert_data_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = affiliateController
