const dashboardController = require('express').Router()
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

// Services
const dashboard_data_service = require('../services/dashboard_data_service')
const performance_summary_service = require('../services/performance_summary_service')
const plan_analytics_summary_service = require('../services/plan_analytics_summary_service')

/**
 * Stats
 */
dashboardController.get(
  '/stats',
  asyncHandler(async (req, res) => {
    const result = await dashboard_data_service()
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Performance Summary
 */
dashboardController.get(
  '/performance_summary',
  asyncHandler(async (req, res) => {
    const result = await performance_summary_service(req.query)
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Plan Analytics Summary
 */
dashboardController.get(
  '/plan_analytics_summary',
  asyncHandler(async (req, res) => {
    const result = await plan_analytics_summary_service()
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = dashboardController
