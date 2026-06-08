const affiliateGeneralRouter = require('express').Router()
const asyncHandler = require('../../../core/utility/helpers/route_async_handler')
const { RC_CHECK_SERVER_ROUTE, RC_SEND_OTP, RC_VERIFY_OTP } = require('../utility/routes_constants')
const {
  MC_SUCCESS_STATUS_CODE,
  MC_DEFAULT_SUCCESS_RESPONSE
} = require('../utility/module_constants')

const AffiliateMW = require('../middleware')
affiliateGeneralRouter.use(AffiliateMW.generalRouteMW.bind(AffiliateMW))

const auth_send_otp = require('../services/auth/auth_send_otp')
const auth_verify_otp = require('../services/auth/auth_verify_otp')

const affiliateController = require('../modules/affiliate/controllers/module_controller')

// Check Server
affiliateGeneralRouter.get(RC_CHECK_SERVER_ROUTE, (req, res) => {
  res.status(MC_SUCCESS_STATUS_CODE).json(MC_DEFAULT_SUCCESS_RESPONSE)
})

/**
 * Send OTP
 * @param {string} phoneNumber
 */
affiliateGeneralRouter.post(
  RC_SEND_OTP,
  asyncHandler(async (req, res) => {
    const result = await auth_send_otp(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Verify OTP
 * @param {string} phoneNumber
 * @param {string} otp
 */
affiliateGeneralRouter.post(
  RC_VERIFY_OTP,
  asyncHandler(async (req, res) => {
    const result = await auth_verify_otp(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

affiliateGeneralRouter.use('/affiliate', affiliateController)

module.exports = affiliateGeneralRouter
