const customerController = require('express').Router()
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

// Middleware
const CustomerMW = require('../../../middleware/index')

// Services
const insert_data_service = require('../services/insert_data_service')
const detail_data_service = require('../services/detail_data_service')
const file_upload_service = require('../services/file_upload_service')
const file_delete_service = require('../services/file_delete_service')
const mark_visit_service = require('../services/mark_visit_service')

/**
 * Add Customer
 * @param {string} fullName
 * @param {string} phoneNumber
 * @param {string} email
 */
customerController.post(
  '/insert',
  asyncHandler(async (req, res) => {
    const result = await insert_data_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Get Customer Detail
 * @param {string} id
 */
customerController.get(
  '/detail',
  asyncHandler(async (req, res) => {
    const result = await detail_data_service({ id: req.user._id })
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Upload Document
 * @param {string} id
 */
customerController.post(
  '/upload_document',
  CustomerMW.uploadFileMW('file', 'customer_documents'),
  asyncHandler(async (req, res) => {
    const result = await file_upload_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Delete Document
 * @param {string} id
 * @param {string} index
 */
customerController.post(
  '/delete_document',
  asyncHandler(async (req, res) => {
    const result = await file_delete_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Mark Visit
 * @param {string} customerId
 */
customerController.post(
  '/mark_visit',
  asyncHandler(async (req, res) => {
    const result = await mark_visit_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = customerController
