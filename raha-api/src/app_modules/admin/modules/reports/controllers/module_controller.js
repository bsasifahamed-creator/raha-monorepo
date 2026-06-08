const reportsRouter = require('express').Router()

const customerReportRouter = require('../modules/customer_report/controllers/module_controller')

reportsRouter.use('/customer_report', customerReportRouter)

module.exports = reportsRouter
