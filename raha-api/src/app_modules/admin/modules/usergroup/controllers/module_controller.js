//constants
const { MC_MODULE_NAME } = require('../constants/module_constants')
const {
  MC_SUCCESS_STATUS_CODE
} = require('../../../utility/module_constants')

const adminUserGroupRouter = require("express").Router()
const asyncHandler = require("../../../../../core/utility/helpers/route_async_handler")

//middlewares
const AdminMW = require("../../../middleware")

//services
const list_data_service = require('../services/list_data_service')
const insert_data_service = require('../services/insert_data_service')
const delete_data_service = require('../services/delete_data_service')
const detail_data_service = require('../services/detail_data_service')
const toggle_active_service = require('../services/toggle_active_service')
const update_permission_modules_service = require('../services/save_permissionmodules_usergroup_service')



/**
 * List userGroup
 * @param {Number} limit
 * @param {Number} skip
 * @param {string} searchText
 */
adminUserGroupRouter.get(
  '/list',
  AdminMW.checkSuperUserRoute,
  asyncHandler(async (req, res) => {
    const result = await list_data_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Add new userGroup
 * @param {string} fullName
 * @param {string} phoneNumber
 */
adminUserGroupRouter.post(
  '/insert',
  AdminMW.checkSuperUserRoute,
  asyncHandler(async (req, res) => {
    const result = await insert_data_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Delete userGroup
 * @param {string} id
 */
adminUserGroupRouter.post(
  '/delete',
  AdminMW.checkSuperUserRoute,
  asyncHandler(async (req, res) => {
    const result = await delete_data_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Toggle active service
 * @param {string} id
 */
adminUserGroupRouter.post(
  '/toggle_active',
  AdminMW.checkSuperUserRoute,
  asyncHandler(async (req, res) => {
    const result = await toggle_active_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Get userGroup detail
 * @param {string} id
 */
adminUserGroupRouter.get(
  '/detail',
  AdminMW.checkSuperUserRoute,
  asyncHandler(async (req, res) => {
    const result = await detail_data_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Get userGroup detail
 * @param {string} id
 */
adminUserGroupRouter.post(
  '/update_permission_modules',
  AdminMW.checkSuperUserRoute,
  asyncHandler(async (req, res) => {
    const result = await update_permission_modules_service(req.body)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)


module.exports = adminUserGroupRouter