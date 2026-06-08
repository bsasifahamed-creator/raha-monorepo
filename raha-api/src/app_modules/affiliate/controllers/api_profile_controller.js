const affiliateProfileRouter = require('express').Router()
const { MC_SUCCESS_STATUS_CODE } = require('../utility/module_constants')
const asyncHandler = require('../../../core/utility/helpers/route_async_handler')
const {
  RC_CHECK_AUTH_ROUTE,
  RC_REMOVE_AUTH_ROUTE,
  RC_GET_CONFIG_DATA
} = require('../utility/routes_constants')

// Middleware
const AffiliateMW = require('../middleware')
affiliateProfileRouter.use(AffiliateMW.profileRouteMW.bind(AffiliateMW))

// Services
const check_auth_service = require('../services/auth/check_auth_service')
const remove_auth_service = require('../services/auth/remove_auth_service')
const get_config_data_service = require('../../../core/services/admin/app/get_config_data_service')

// Routes
const customerController = require('../modules/customer/controllers/module_controller')
const dashboardController = require('../modules/dashboard/controllers/module_controller')
const planPurchaseController = require('../modules/plan_purchase/controllers/module_controller')
const paymentTransactionController = require('../modules/payment_transaction/controllers/module_controller')

/**
 * Check Auth
 */
affiliateProfileRouter.get(
  RC_CHECK_AUTH_ROUTE,
  asyncHandler(async (req, res) => {
    const result = await check_auth_service({
      user: req.user,
      accessToken: req.accessToken
    })
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Remove Auth
 */
affiliateProfileRouter.post(
  RC_REMOVE_AUTH_ROUTE,
  asyncHandler(async (req, res) => {
    const data = await remove_auth_service({
      accessToken: req.accessToken,
      userId: req.user._id
    })
    res.status(MC_SUCCESS_STATUS_CODE).send(data)
  })
)

/**
 * Get Config Data
 */
affiliateProfileRouter.get(
  RC_GET_CONFIG_DATA,
  asyncHandler(async (req, res) => {
    const result = await get_config_data_service()
    res.status(MC_SUCCESS_STATUS_CODE).send({ data: result })
  })
)

affiliateProfileRouter.use('/dashboard', dashboardController)
affiliateProfileRouter.use('/customer', customerController)
affiliateProfileRouter.use('/plan_purchase', planPurchaseController)
affiliateProfileRouter.use('/payment_transaction', paymentTransactionController)

module.exports = affiliateProfileRouter
