const WebhookRouter = require('express').Router()

const stripeWebhookController = require('./controllers/stripe_webhook_controller')

WebhookRouter.use('/', stripeWebhookController)

module.exports = WebhookRouter
