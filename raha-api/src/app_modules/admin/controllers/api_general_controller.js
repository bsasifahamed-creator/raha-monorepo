const { Router } = require('express')
const AdminMW = require('../middleware')

const adminGeneralRouter = Router()

adminGeneralRouter.use(AdminMW.generalRouteMW.bind(AdminMW))

const asyncHandler = require('../../../core/utility/helpers/route_async_handler')

const make_auth_service = require('../services/auth/make_auth_service')
const forgot_password_service = require('../services/forgot_password/forgot_password_service')
const reset_password_service = require('../services/forgot_password/reset_password_service')
const get_config_data_service = require('../services/app/get_config_data_service')

const {
  RC_MAKE_LOGIN,
  RC_FORGOT_PASSWORD,
  RC_RESET_PASSWORD,
  RC_CHECK_SERVER_ROUTE,
  RC_GET_CONFIG_DATA
} = require('../utility/routes_constants')
const {
  MC_SUCCESS_STATUS_CODE,
  MC_DEFAULT_SUCCESS_RESPONSE
} = require('../utility/module_constants')

// Route definitions

//check server
adminGeneralRouter.get(RC_CHECK_SERVER_ROUTE, (req, res) => {
  res.status(MC_SUCCESS_STATUS_CODE).json(MC_DEFAULT_SUCCESS_RESPONSE)
})

/**
 * Make Login
 */
adminGeneralRouter.post(
  RC_MAKE_LOGIN,
  AdminMW.configMiddleware,
  asyncHandler(async (req, res) => {
    const result = await make_auth_service({
      ...req.body,
      ip_address: req.ip_address
    })
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Get Config - General
 */
adminGeneralRouter.get(
  RC_GET_CONFIG_DATA,
  asyncHandler(async (req, res) => {
    const result = await get_config_data_service(true)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Forgot Password
 */
adminGeneralRouter.post(
  RC_FORGOT_PASSWORD,
  asyncHandler(async (req, res) => {
    const result = await forgot_password_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Reset Password
 */
adminGeneralRouter.post(
  RC_RESET_PASSWORD,
  asyncHandler(async (req, res) => {
    const result = await reset_password_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = adminGeneralRouter
