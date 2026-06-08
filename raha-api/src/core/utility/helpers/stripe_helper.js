const Stripe = require('stripe')
const { logInfo, logError } = require('../log_utility')

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: process.env.STRIPE_API_VERSION || '2026-04-22.dahlia'
})

/**
 * Creates a Stripe Checkout Session
 * @param {Object} options
 * @param {Array} options.lineItems - Array of line items for checkout
 * @param {string} options.successUrl - URL to redirect on success
 * @param {string} options.cancelUrl - URL to redirect on cancel
 * @param {string} options.mode - Checkout mode ('payment' or 'subscription')
 * @param {Object} options.metadata - Custom metadata (customerId, planId, etc.)
 * @param {string} options.customerEmail - Customer email for the session
 * @returns {Object} Stripe Checkout Session
 */
const createCheckoutSession = async ({
  lineItems,
  successUrl,
  cancelUrl,
  mode = 'payment',
  metadata = {},
  customerEmail
}) => {
  try {
    const sessionConfig = {
      payment_method_types: ['card'],
      line_items: lineItems,
      mode,
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata,
      expires_at: Math.floor(Date.now() / 1000) + 1800 // 30 minutes from now
    }

    if (customerEmail) {
      sessionConfig.customer_email = customerEmail
    }

    const session = await stripe.checkout.sessions.create(sessionConfig)

    logInfo(
      `[STRIPE] Checkout session created | sessionId: ${session.id} | metadata: ${JSON.stringify(metadata)} | amount: ${lineItems[0]?.price_data?.unit_amount || 'N/A'}`
    )

    return session
  } catch (error) {
    logError(
      `[STRIPE] Failed to create checkout session | error: ${error.message} | metadata: ${JSON.stringify(metadata)}`
    )
    throw error
  }
}

/**
 * Constructs and verifies a Stripe webhook event from the raw body
 * @param {Buffer} rawBody - Raw request body
 * @param {string} signature - Stripe-Signature header value
 * @returns {Object} Verified Stripe event
 */
const constructWebhookEvent = (rawBody, signature) => {
  try {
    const event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    )

    logInfo(`[STRIPE WEBHOOK] Event verified | eventId: ${event.id} | type: ${event.type}`)

    return event
  } catch (error) {
    logError(`[STRIPE WEBHOOK] Signature verification failed | error: ${error.message}`)
    throw error
  }
}

module.exports = {
  stripe,
  createCheckoutSession,
  constructWebhookEvent
}
