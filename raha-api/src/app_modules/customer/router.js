const CustomerRouter = require('express').Router()

const customerGeneralRouter = require('./controllers/api_general_controller')
const customerProfileRouter = require('./controllers/api_profile_controller')

CustomerRouter.use('/general', customerGeneralRouter)
CustomerRouter.use('/profile', customerProfileRouter)

module.exports = CustomerRouter
