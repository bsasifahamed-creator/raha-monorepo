const PlanBenefitRepo = require('../../../../../app/repos/PlanBenefitRepo')
const { compareAndUpdateObject } = require('../../../../../core/utility/obj_utility')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

const validate = async ({ name, benefitId, plan, category, discountPercentage }) => {
  const validationResponse = { message: '' }

  if (name !== undefined) {
    if (!name?.trim()) {
      validationResponse.message = 'Name Required'
    }

    if (benefitId && !isValidObjectID(benefitId)) {
      validationResponse.message = 'Valid Benefit ID is Required'
    }
  }

  if (!plan || (plan && !isValidObjectID(plan))) {
    validationResponse.message = 'Valid Plan ID is Required'
  }

  if (!category || (category && !isValidObjectID(category))) {
    validationResponse.message = 'Valid Category ID is Required'
  }

  if (discountPercentage != null && (discountPercentage < 0 || discountPercentage > 100)) {
    validationResponse.message = 'Discount percentage must be between 0 and 100'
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

  let dataToSave = await PlanBenefitRepo.findOneData({
    deleted: false,
    plan: params.plan,
    category: params.category
  })

  if (!dataToSave) {
    dataToSave = PlanBenefitRepo.createNew({
      plan: params.plan,
      category: params.category,
      discountPercentage: params.discountPercentage ?? 0,
      benefits: []
    })
  }

  if (!params.name && params.discountPercentage != null) {
    dataToSave.discountPercentage = params.discountPercentage
    await dataToSave.save()
    return {
      addedData: dataToSave.toJSON(),
      message: 'Discount percentage updated successfully'
    }
  }

  dataToSave.benefits = dataToSave.benefits || []

  // Check for duplicate name
  const duplicate = dataToSave.benefits.find(
    b => b.name === params.name && (!params.benefitId || b._id.toString() !== params.benefitId)
  )
  if (duplicate) {
    throwValidationError('A benefit with this name already exists')
  }

  if (params.benefitId) {
    // Update existing benefit
    const existingBenefit = dataToSave.benefits.id(params.benefitId)
    if (!existingBenefit) {
      throwValidationError('Benefit not found')
    }
    existingBenefit.name = params.name
    existingBenefit.description = params.description
  } else {
    // Create new benefit
    dataToSave.benefits.push({ name: params.name, description: params.description })
  }

  compareAndUpdateObject({
    objectToUpdate: dataToSave,
    keysToUpdate: ['discountPercentage'],
    incomingDataObject: {
      discountPercentage: params.discountPercentage
    }
  })

  await dataToSave.save()

  return {
    addedData: dataToSave.toJSON(),
    message: params.id ? 'Plan Benefit updated successfully' : 'Plan Benefit created successfully'
  }
}
