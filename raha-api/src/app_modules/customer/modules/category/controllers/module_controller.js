const categoryController = require('express').Router()
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

// Services
const list_data_general_service = require('../services/list_data_general_service')

/**
 * List General Categories
 * @param {Number} limit
 * @param {Number} skip
 * @param {string} searchText
 */
categoryController.get(
  '/list_general',
  asyncHandler(async (req, res) => {
    const result = await list_data_general_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = categoryController
