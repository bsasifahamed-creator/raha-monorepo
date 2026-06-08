const CategoryRepo = require('../../../../../app/repos/CategoryRepo')
const PlanRepo = require('../../../../../app/repos/PlanRepo')

const { CommonErrors } = require('../../../utility/error_messages')
const { compareAndUpdateObject } = require('../../../../../core/utility/obj_utility')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

const validate = async ({ id, name, uploadedImage, planId, image }) => {
  const validationResponse = { message: '' }

  if (id) {
    if (!isValidObjectID(id)) {
      validationResponse.message = CommonErrors.INVALID_ID_PROVIDED
    }
  }

  if (!name?.trim()) {
    validationResponse.message = 'Name Required'
  }

  if (!uploadedImage && !image) {
    validationResponse.message = 'Image Required'
  }

  if (!planId || !isValidObjectID(planId)) {
    validationResponse.message = 'Valid plan ID is required'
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

  let dataToSave = null
  if (params.id) {
    dataToSave = await CategoryRepo.findOneData({ deleted: false, _id: params.id })
    if (!dataToSave) {
      throwValidationError(CommonErrors.INVALID_ID_PROVIDED)
    }
  } else {
    dataToSave = CategoryRepo.createNew()
  }

  compareAndUpdateObject({
    objectToUpdate: dataToSave,
    keysToUpdate: ['name'],
    incomingDataObject: {
      name: params.name
    }
  })

  if (params.uploadedImage) {
    dataToSave.image = params.uploadedImage
  }

  const selectedPlan = await PlanRepo.getSelectedPlan(params.planId)
  if (!selectedPlan) {
    throwValidationError('Selected plan not found')
  }

  const relatedPlans = await PlanRepo.getPlansByTier(selectedPlan.tier)
  if (relatedPlans.length === 0) {
    throwValidationError('No active plans found')
  }

  dataToSave.plans = relatedPlans.map(p => p._id)

  await dataToSave.save()

  return {
    addedData: dataToSave.toJSON(),
    message: params.id ? 'Category updated successfully' : 'Category created successfully'
  }
}
