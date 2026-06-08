const { constructWebhookEvent } = require('../../../core/utility/helpers/stripe_helper')
const { logError } = require('../../../core/utility/log_utility')

const verifyStripeSignature = (req, res, next) => {
  const signature = req.headers['stripe-signature']

  if (!signature) {
    logError('[STRIPE WEBHOOK] Missing stripe-signature header')
    return res.status(400).json({ error: 'Missing stripe-signature header' })
  }

  if (!req.rawBody) {
    logError('[STRIPE WEBHOOK] Missing raw body - ensure express.json verify is configured')
    return res.status(400).json({ error: 'Webhook processing error' })
  }

  try {
    const event = constructWebhookEvent(req.rawBody, signature)
    req.stripeEvent = event
    next()
  } catch (error) {
    logError(`[STRIPE WEBHOOK] Signature verification failed | error: ${error.message}`)
    return res.status(400).json({ error: 'Webhook signature verification failed' })
  }
}

module.exports = verifyStripeSignature
