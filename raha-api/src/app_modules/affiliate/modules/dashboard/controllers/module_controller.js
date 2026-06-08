const dashboardController = require('express').Router()
const { MC_SUCCESS_STATUS_CODE } = require('../../../utility/module_constants')
const asyncHandler = require('../../../../../core/utility/helpers/route_async_handler')

// Services
const dashboard_data_service = require('../services/dashboard_data_service')
const monthly_trend_data_service = require('../services/monthly_trend_data_service')

/**
 * Dashboard Summary
 */
dashboardController.get(
  '/summary',
  asyncHandler(async (req, res) => {
    const affiliateId = req.user?._id
    const result = await dashboard_data_service({ affiliateId })
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

/**
 * Monthly Trend Chart
 */
dashboardController.get(
  '/monthly_trend',
  asyncHandler(async (req, res) => {
    const affiliateId = req.user?._id
    const result = await monthly_trend_data_service({ ...req.query, affiliateId })
    res.status(MC_SUCCESS_STATUS_CODE).send(result)
  })
)

module.exports = dashboardController
