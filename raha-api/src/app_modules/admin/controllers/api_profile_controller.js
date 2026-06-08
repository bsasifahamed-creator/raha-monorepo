// Constants
const {
  RC_CHECK_AUTH_ROUTE,
  RC_REMOVE_AUTH_ROUTE,
  RC_UPLOAD_IMAGE_TEMP,
  RC_GET_CONFIG_DATA,
  RC_UPDATE_PROFILE,
  RC_GET_PERMISSION_MODULES_USER,
  RC_CHECK_MODULE_PERMISSIONS,
  RC_INSERT_FIREBASE_TOKEN,
  RC_UPDATE_PROFILE_IMAGE,
  RC_REMOVE_PROFILE_IMAGE
} = require('../utility/routes_constants')
const { MC_SUCCESS_STATUS_CODE } = require('../utility/module_constants')
const {
  FC_TEMP_FOLDER_NAME,
  FC_IMAGE_FOLDER_NAME
} = require('../../../app/utility/constants/file_constants')

// Middlewares
const AdminMW = require('../middleware')
const adminProfileRouter = require('express').Router()
adminProfileRouter.use(AdminMW.profileRouteMW.bind(AdminMW))
const asyncHandler = require('../../../core/utility/helpers/route_async_handler')

// Services
const check_auth_service = require('../services/auth/check_auth_service')
const remove_auth_service = require('../services/auth/remove_auth_service')
const get_permission_modules_user_service = require('../services/app/get_permission_modules_user_service')
const check_module_permission_service = require('../services/app/check_module_permission_service')
const get_config_data_service = require('../services/app/get_config_data_service')
const insert_file_temp_service = require('../../../app/services/general_services/file_temp/insert_file_temp_service')
const update_profile_service = require('../services/profile/update_profile_service')
const insert_firebase_token_service = require('../services/profile/insert_firebase_token_service')
const update_profile_image_service = require('../services/profile/update_profile_image_service')
const remove_profile_image = require('../services/profile/remove_profile_image')

// Routes
const adminUserRouter = require('../modules/admin_user/controllers/module_controller')
const adminDashboardRouter = require('../modules/dashboard/controllers/module_controller')
const planController = require('../modules/plan/controllers/module_controller')
const planBenefitController = require('../modules/plan_benefit/controllers/module_controller')
const categoryController = require('../modules/category/controllers/module_controller')
const partnerController = require('../modules/partner/controllers/module_controller')
const customerController = require('../modules/customer/controllers/module_controller')
const planPurchaseController = require('../modules/plan_purchase/controllers/module_controller')
const affiliateController = require('../modules/affiliate/controllers/module_controller')
const adminUserGroupRouter = require('../modules/usergroup/controllers/module_controller')
const configRouter = require('../modules/config/controllers/module_controller')
const reportsRouter = require('../modules/reports/controllers/module_controller')
const affiliateTypeController = require('../modules/affiliate_type/controllers/module_controller')
const enquiryController = require('../modules/enquiry/controllers/module_controller')
const paymentTransactionController = require('../modules/payment_transaction/controllers/module_controller')
const visitController = require('../modules/visit/controllers/module_controller')

/**
 * Check Auth
 */
adminProfileRouter.get(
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
 * Get Permission Modules User
 */
adminProfileRouter.get(
  RC_GET_PERMISSION_MODULES_USER,
  asyncHandler(async (req, res) => {
    const data = {
      data: await get_permission_modules_user_service(req.user.usergroup._id),
      message: ''
    }
    res.status(MC_SUCCESS_STATUS_CODE).send(data)
  })
)

/**
 * Check Module Permissions
 */
adminProfileRouter.post(
  RC_CHECK_MODULE_PERMISSIONS,
  asyncHandler(async (req, res) => {
    const data = await check_module_permission_service({
      user_group: req.user.usergroup._id,
      ...req.body
    })
    res.status(MC_SUCCESS_STATUS_CODE).send(data)
  })
)

/**
 * Update Profile
 */
adminProfileRouter.post(
  RC_UPDATE_PROFILE,
  AdminMW.uploadImageMW('image', FC_IMAGE_FOLDER_NAME),
  asyncHandler(async (req, res) => {
    req.body.id = req.user._id
    const data = await update_profile_service(req.body, req.user._id, req.accessToken)
    res.status(MC_SUCCESS_STATUS_CODE).send(data)
  })
)

/**
 * Get Config Data
 */
adminProfileRouter.get(
  RC_GET_CONFIG_DATA,
  asyncHandler(async (req, res) => {
    const result = await get_config_data_service()
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Upload Image Temp
 */
adminProfileRouter.post(
  RC_UPLOAD_IMAGE_TEMP,
  AdminMW.uploadImageMW('image', FC_TEMP_FOLDER_NAME),
  asyncHandler(async (req, res) => {
    const data = await insert_file_temp_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(data)
  })
)

/**
 * Remove Auth
 */
adminProfileRouter.post(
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
 * Remove Profile Image
 */
adminProfileRouter.post(
  RC_REMOVE_PROFILE_IMAGE,
  asyncHandler(async (req, res) => {
    const result = await remove_profile_image(req.user._id)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Update Profile Image
 */
adminProfileRouter.post(
  RC_UPDATE_PROFILE_IMAGE,
  asyncHandler(async (req, res) => {
    req.body.id = req.user._id
    const data = await update_profile_image_service(req.body, req.user._id)
    res.status(MC_SUCCESS_STATUS_CODE).send(data)
  })
)

/**
 * Insert Firebase Token
 */
adminProfileRouter.post(
  RC_INSERT_FIREBASE_TOKEN,
  asyncHandler(async (req, res) => {
    const result = await insert_firebase_token_service(req.body, req.accessToken, req.user._id)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

adminProfileRouter.use('/admin_users', adminUserRouter)
adminProfileRouter.use('/usergroup', adminUserGroupRouter)
adminProfileRouter.use('/dashboard', adminDashboardRouter)
adminProfileRouter.use('/plan', planController)
adminProfileRouter.use('/plan_benefit', planBenefitController)
adminProfileRouter.use('/category', categoryController)
adminProfileRouter.use('/partner', partnerController)
adminProfileRouter.use('/customer', customerController)
adminProfileRouter.use('/plan_purchase', planPurchaseController)
adminProfileRouter.use('/affiliate', affiliateController)
adminProfileRouter.use('/affiliate_type', affiliateTypeController)
adminProfileRouter.use('/enquiry', enquiryController)
adminProfileRouter.use('/config', configRouter)
adminProfileRouter.use('/reports', reportsRouter)
adminProfileRouter.use('/payment_transaction', paymentTransactionController)
adminProfileRouter.use('/visit', visitController)

module.exports = adminProfileRouter
