const paymentController = require('express').Router()
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

// Services
const create_checkout_service = require('../services/create_checkout_service')
const get_payment_status_service = require('../services/get_payment_status_service')
const cancel_payment_service = require('../services/cancel_payment_service')

/**
 * Create Stripe Checkout Session
 */
paymentController.post(
  '/create_checkout',
  asyncHandler(async (req, res) => {
    const customerId = req.user._id
    const result = await create_checkout_service({
      ...req.body,
      customerId
    })
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Get Payment Status
 * @param {string} paymentId - Payment record ID
 */
paymentController.get(
  '/status',
  asyncHandler(async (req, res) => {
    const result = await get_payment_status_service({
      paymentTransactionId: req.query.paymentTransactionId,
      stripeSessionId: req.query.stripeSessionId,
      customerId: req.user._id
    })
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Cancel Payment
 * @param {string} paymentId - Payment record ID
 */
paymentController.post(
  '/cancel',
  asyncHandler(async (req, res) => {
    const result = await cancel_payment_service({
      paymentTransactionId: req.body.paymentTransactionId,
      stripeSessionId: req.body.stripeSessionId,
      customerId: req.user._id
    })
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = paymentController
