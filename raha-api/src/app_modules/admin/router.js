const { Router } = require("express")
const AdminRouter = Router()
const adminGeneralRouter = require("./controllers/api_general_controller")
const adminProfileRouter = require('./controllers/api_profile_controller')
AdminRouter.use('/general', adminGeneralRouter)
AdminRouter.use('/profile', adminProfileRouter)
module.exports = AdminRouter