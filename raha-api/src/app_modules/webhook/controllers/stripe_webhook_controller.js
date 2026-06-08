const stripeWebhookController = require('express').Router()
const verifyStripeSignature = require('../middleware/stripe_signature_middleware')
const { STRIPE_EVENTS } = require('../../../app/utility/constants/stripe_constants')
const { logInfo, logError } = require('../../../core/utility/log_utility')
const { MC_SUCCESS_STATUS_CODE } = require('../utility/module_constants')

// Services
const handleCheckoutCompleted = require('../services/handle_checkout_completed')
const handlePaymentFailed = require('../services/handle_payment_failed')

stripeWebhookController.post('/stripe', verifyStripeSignature, async (req, res) => {
  const event = req.stripeEvent

  logInfo(`[STRIPE WEBHOOK] Event received | eventId: ${event.id} | type: ${event.type}`)

  try {
    switch (event.type) {
      case STRIPE_EVENTS.CHECKOUT_SESSION_COMPLETED:
        await handleCheckoutCompleted(event.data.object)
        break

      case STRIPE_EVENTS.CHECKOUT_SESSION_EXPIRED:
      case STRIPE_EVENTS.PAYMENT_INTENT_FAILED:
        await handlePaymentFailed(event.data.object, event.type)
        break

      default:
        logInfo(`[STRIPE WEBHOOK] Unhandled event type: ${event.type}`)
    }

    // Always respond 200 to Stripe to acknowledge receipt
    return res.status(MC_SUCCESS_STATUS_CODE).json({ received: true })
  } catch (error) {
    logError(
      `[STRIPE WEBHOOK] Error processing event | eventId: ${event.id} | type: ${event.type} | error: ${error.message}`
    )
    // Still return 200 — Stripe recommends acknowledging receipt even on processing errors
    // to avoid unnecessary retries. The error is logged for investigation.
    return res.status(MC_SUCCESS_STATUS_CODE).json({ received: true })
  }
})

module.exports = stripeWebhookController
