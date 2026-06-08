const paymentTransactionController = require('express').Router()
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

// Services
const create_checkout_service = require('../services/create_checkout_service')
const get_payment_status_service = require('../services/get_payment_status_service')
const cancel_payment_service = require('../services/cancel_payment_service')

/**
 * Create Stripe Checkout Session (Affiliate buying for Customer)
 */
paymentTransactionController.post(
  '/create_checkout',
  asyncHandler(async (req, res) => {
    const affiliateId = req.user._id
    const result = await create_checkout_service({
      ...req.body,
      affiliateId
    })
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Get Payment Status
 */
paymentTransactionController.get(
  '/status',
  asyncHandler(async (req, res) => {
    const result = await get_payment_status_service({
      paymentTransactionId: req.query.paymentTransactionId,
      stripeSessionId: req.query.stripeSessionId,
      affiliateId: req.user._id
    })
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Cancel Payment
 */
paymentTransactionController.post(
  '/cancel',
  asyncHandler(async (req, res) => {
    const result = await cancel_payment_service({
      paymentTransactionId: req.body.paymentTransactionId,
      stripeSessionId: req.body.stripeSessionId,
      affiliateId: req.user._id
    })
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = paymentTransactionController
