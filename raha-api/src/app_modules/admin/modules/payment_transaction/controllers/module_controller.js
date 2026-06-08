const paymentTransactionController = require('express').Router()
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

// Services
const list_data_service = require('../services/list_data_service')

/**
 * List All Payment Transactions
 */
paymentTransactionController.get(
  '/list',
  asyncHandler(async (req, res) => {
    const result = await list_data_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = paymentTransactionController
