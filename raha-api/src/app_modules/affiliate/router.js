const AffiliateRouter = require('express').Router()

const affiliateGeneralRouter = require('./controllers/api_general_controller')
const affiliateProfileRouter = require('./controllers/api_profile_controller')

AffiliateRouter.use('/general', affiliateGeneralRouter)
AffiliateRouter.use('/profile', affiliateProfileRouter)

module.exports = AffiliateRouter
