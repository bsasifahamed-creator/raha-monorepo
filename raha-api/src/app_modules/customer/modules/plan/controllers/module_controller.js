const planController = require('express').Router()
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

// Services
const list_data_service = require('../services/list_data_service')
const detail_data_service = require('../services/detail_data_service')

/**
 * List Plans
 * @param {Number} limit
 * @param {Number} skip
 * @param {string} searchText
 */
planController.get(
  '/list',
  asyncHandler(async (req, res) => {
    const result = await list_data_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Plan Detail
 * @param {string} id
 */
planController.get(
  '/detail',
  asyncHandler(async (req, res) => {
    const result = await detail_data_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = planController
