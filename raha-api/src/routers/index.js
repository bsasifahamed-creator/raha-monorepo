const masterRouter = require('express').Router()

const adminRouter = require('../app_modules/admin/router')
const customerRouter = require('../app_modules/customer/router')
const affiliateRouter = require('../app_modules/affiliate/router')
const webhookRouter = require('../app_modules/webhook/router')

masterRouter.use('/admin', adminRouter)
masterRouter.use('/customer', customerRouter)
masterRouter.use('/affiliate', affiliateRouter)
masterRouter.use('/webhook', webhookRouter)

module.exports = masterRouter
