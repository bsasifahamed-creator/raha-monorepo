const partnerController = require('express').Router()
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

const list_data_service = require('../services/list_data_service')
const detail_data_service = require('../services/detail_data_service')
const insert_data_service = require('../services/insert_data_service')

/**
 * List Partners
 * @param {Number} limit
 * @param {Number} skip
 * @param {string} searchText
 * @param {string} categoryId
 */
partnerController.get(
  '/list',
  asyncHandler(async (req, res) => {
    const result = await list_data_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Add Partner Request
 * @param {string} name
 * @param {string} address
 * @param {string} contactName
 * @param {string} email
 * @param {string} phoneNumber
 */
partnerController.post(
  '/insert',
  asyncHandler(async (req, res) => {
    const result = await insert_data_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Partner Detail
 * @param {string} id
 */
partnerController.get(
  '/detail',
  asyncHandler(async (req, res) => {
    const result = await detail_data_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = partnerController
