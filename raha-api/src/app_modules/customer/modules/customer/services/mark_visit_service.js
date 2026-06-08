const VisitRepo = require('../../../../../app/repos/VisitRepo')
const CustomerRepo = require('../../../../../app/repos/CustomerRepo')
const PartnerRepo = require('../../../../../app/repos/PartnerRepo')
const { CommonErrors } = require('../../../../admin/utility/error_messages')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

module.exports = async ({ customerId, partnerId }) => {
  if (!customerId) {
    throwValidationError('Customer ID is required')
  }

  if (!partnerId) {
    throwValidationError('Partner ID is required')
  }

  const partner = await PartnerRepo.getDataById(partnerId)
  if (!partner) {
    throwValidationError('Partner not found')
  }

  const customer = await CustomerRepo.getDataById(customerId)
  if (!customer) {
    throwValidationError(CommonErrors.notFound)
  }

  // Optional: Check if customer has an active plan before marking visit
  if (!customer.activePlan || !customer.activePlan.plan) {
    throwValidationError('Customer does not have an active plan')
  }

  // Check plan expiration
  if (customer.activePlan.endDate && new Date(customer.activePlan.endDate) < new Date()) {
    throwValidationError('Plan has expired')
  }

  // Check if partner is included in customer's active plan
  const planIdStr = customer.activePlan.plan.toString()
  const isPlanIncluded = partner.plans && partner.plans.some(p => p.toString() === planIdStr)
  if (!isPlanIncluded) {
    throwValidationError("This partner is not included in the customer's active plan")
  }

  const visit = await VisitRepo.saveData({
    customer: customerId,
    plan: customer.activePlan.plan,
    planName: customer.activePlan.name,
    partner: partnerId,
    visitDate: new Date()
  })

  return {
    success: true,
    message: 'Visit marked successfully',
    data: visit
  }
}
