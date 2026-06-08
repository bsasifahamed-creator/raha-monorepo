const PlanPurchaseRepo = require('../../../../../app/repos/PlanPurchaseRepo')
const PlanRepo = require('../../../../../app/repos/PlanRepo')
const CustomerRepo = require('../../../../../app/repos/CustomerRepo')

const { VAT_PERCENTAGE } = require('../../../../../app/utility/constants/app_constants')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')
const { PAYMENT_STATUS } = require('../../../../../app/utility/constants/payment_constants')

const validate = async ({ customerId, planId, orderId }) => {
  const validationResponse = { message: '' }

  if (!customerId || (customerId && !isValidObjectID(customerId))) {
    validationResponse.message = 'Valid Customer ID is Required'
  }

  if (!planId || (planId && !isValidObjectID(planId))) {
    validationResponse.message = 'Valid Plan ID is Required'
  }

  if (!orderId) {
    validationResponse.message = 'Order ID Required'
  }

  return {
    success: !validationResponse.message,
    message: validationResponse.message
  }
}

module.exports = async params => {
  const validationResponse = await validate(params)
  if (!validationResponse.success) {
    throwValidationError(validationResponse.message)
  }

  const plan = await PlanRepo.findOneData({ deleted: false, _id: params.planId })
  if (!plan) {
    throwValidationError('Invalid Plan')
  }

  const now = new Date()
  const startDate = new Date(now.toISOString())
  const endDate = new Date(startDate)
  endDate.setUTCFullYear(endDate.getUTCFullYear() + 1)

  // Supersede any currently active plan
  await PlanPurchaseRepo.updateMany(
    {
      customer: params.customerId,
      isSuperseded: false,
      endDate: { $gte: new Date() }
    },
    { $set: { isSuperseded: true } }
  )

  const planAmount = plan.amount
  const vatAmount = (planAmount * VAT_PERCENTAGE) / 100
  const totalPaid = planAmount + vatAmount

  // Create new plan purchase
  const dataToSave = await PlanPurchaseRepo.createNew({
    customer: params.customerId,
    plan: params.planId,
    planName: plan.name,
    planAmount,
    startDate,
    endDate,
    vatPercentage: VAT_PERCENTAGE,
    vatAmount,
    totalPaid,
    platformRevenue: planAmount,
    orderId: params.orderId,
    paymentStatus: PAYMENT_STATUS.PAID
  })

  await dataToSave.save()

  const updatedCustomer = await CustomerRepo.findByIdAndUpdate(
    params.customerId,
    {
      activePlan: {
        name: plan.name,
        plan: params.planId,
        startDate,
        endDate
      }
    },
    { new: true }
  )
  if (!updatedCustomer) throwValidationError('Customer not found')

  return {
    addedData: dataToSave.toJSON(),
    message: 'Plan Purchased Successfully'
  }
}
