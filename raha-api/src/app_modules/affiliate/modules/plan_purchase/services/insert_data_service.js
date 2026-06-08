const PlanPurchaseRepo = require('../../../../../app/repos/PlanPurchaseRepo')
const PlanRepo = require('../../../../../app/repos/PlanRepo')
const CustomerRepo = require('../../../../../app/repos/CustomerRepo')

const { VAT_PERCENTAGE } = require('../../../../../app/utility/constants/app_constants')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')
const { PAYMENT_STATUS } = require('../../../../../app/utility/constants/payment_constants')

const validate = async ({ planId, orderId, phoneNumber }) => {
  const validationResponse = { message: '' }

  if (!planId || (planId && !isValidObjectID(planId))) {
    validationResponse.message = 'Valid Plan ID is Required'
  }

  if (!orderId) {
    validationResponse.message = 'Order ID Required'
  }

  if (!phoneNumber) {
    validationResponse.message = 'WhatsApp Number Required'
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

  const customer = await CustomerRepo.findOneData({
    deleted: false,
    phoneNumber: params.phoneNumber
  })
  if (!customer) {
    throwValidationError('Customer not found.')
  }

  const now = new Date()
  const startDate = new Date(now.toISOString())
  const endDate = new Date(startDate)
  endDate.setUTCFullYear(endDate.getUTCFullYear() + 1)

  // Supersede any currently active plan
  await PlanPurchaseRepo.updateMany(
    {
      customer: customer._id,
      isSuperseded: false,
      endDate: { $gte: new Date() }
    },
    { $set: { isSuperseded: true } }
  )

  const roundTo2 = num => Number(num.toFixed(2))

  const planAmount = roundTo2(plan.amount)
  const affiliatePlanAmount = roundTo2(plan.affiliateAmount)
  const vatAmount = roundTo2((affiliatePlanAmount * VAT_PERCENTAGE) / 100)
  const totalPaid = roundTo2(affiliatePlanAmount + vatAmount)

  // Create new plan purchase
  const dataToSave = await PlanPurchaseRepo.createNew({
    customer: customer._id,
    plan: params.planId,
    planName: plan.name,
    planAmount,
    startDate,
    endDate,
    affiliatePlanAmount,
    vatPercentage: VAT_PERCENTAGE,
    vatAmount,
    totalPaid,
    affiliate: params.affiliateId,
    affiliateRevenue: roundTo2(planAmount - affiliatePlanAmount), // CHECK
    platformRevenue: affiliatePlanAmount,
    orderId: params.orderId,
    paymentStatus: PAYMENT_STATUS.PAID
  })

  await dataToSave.save()

  const updatedCustomer = await CustomerRepo.findByIdAndUpdate(
    customer._id,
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
