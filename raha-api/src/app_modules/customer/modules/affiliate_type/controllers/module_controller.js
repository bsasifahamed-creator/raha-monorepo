const affiliateTypeController = require('express').Router()
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

// Services
const list_data_general_service = require('../services/list_data_general_service')

/**
 * List General Affiliate Types
 * @param {Number} limit
 * @param {Number} skip
 */
affiliateTypeController.get(
  '/list_general',
  asyncHandler(async (req, res) => {
    const result = await list_data_general_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = affiliateTypeController
