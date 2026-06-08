const customerGeneralRouter = require('express').Router()
const asyncHandler = require('../../../core/utility/helpers/route_async_handler')
const { RC_CHECK_SERVER_ROUTE, RC_SEND_OTP, RC_VERIFY_OTP } = require('../utility/routes_constants')
const {
  MC_SUCCESS_STATUS_CODE,
  MC_DEFAULT_SUCCESS_RESPONSE
} = require('../utility/module_constants')

const CustomerMW = require('../middleware')
customerGeneralRouter.use(CustomerMW.generalRouteMW.bind(CustomerMW))

const auth_send_otp = require('../services/auth/auth_send_otp')
const auth_verify_otp = require('../services/auth/auth_verify_otp')
const planController = require('../modules/plan/controllers/module_controller')
const partnerController = require('../modules/partner/controllers/module_controller')
const categoryController = require('../modules/category/controllers/module_controller')
const planBenefitController = require('../modules/plan_benefit/controllers/module_controller')
const enquiryController = require('../modules/enquiry/controllers/module_controller')

const insert_data_service = require('../modules/customer/services/insert_data_service')
const affiliateTypeController = require('../modules/affiliate_type/controllers/module_controller')
const mark_visit_service = require('../modules/customer/services/mark_visit_service')

// Check Server
customerGeneralRouter.get(RC_CHECK_SERVER_ROUTE, (req, res) => {
  res.status(MC_SUCCESS_STATUS_CODE).json(MC_DEFAULT_SUCCESS_RESPONSE)
})

/**
 * Send OTP
 * @param {string} phoneNumber
 */
customerGeneralRouter.post(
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
customerGeneralRouter.post(
  RC_VERIFY_OTP,
  asyncHandler(async (req, res) => {
    const result = await auth_verify_otp(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Register Customer
 * @param {string} fullName
 * @param {string} phoneNumber
 * @param {string} email
 */
customerGeneralRouter.post(
  '/customer/insert',
  asyncHandler(async (req, res) => {
    const result = await insert_data_service({ ...req.body, isRegister: true })
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)


/**
 * Mark Visit
 * @param {string} customerId
 */
customerGeneralRouter.post(
  '/customer/mark_visit',
  asyncHandler(async (req, res) => {
    const result = await mark_visit_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

customerGeneralRouter.use('/plan', planController)
customerGeneralRouter.use('/partner', partnerController)
customerGeneralRouter.use('/category', categoryController)
customerGeneralRouter.use('/plan_benefit', planBenefitController)
customerGeneralRouter.use('/affiliate_type', affiliateTypeController)
customerGeneralRouter.use('/enquiry', enquiryController)

module.exports = customerGeneralRouter
