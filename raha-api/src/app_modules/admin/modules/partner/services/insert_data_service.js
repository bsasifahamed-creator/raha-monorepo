const PartnerRepo = require('../../../../../app/repos/PartnerRepo')
const PlanRepo = require('../../../../../app/repos/PlanRepo')
const { CommonErrors } = require('../../../utility/error_messages')
const { compareAndUpdateObject } = require('../../../../../core/utility/obj_utility')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')
const { APPROVAL_STATUS } = require('../../../../../app/utility/constants/approval_constants')
const { sanitizeHTML } = require('../../../../../core/utility/string_utility')

const validate = async ({
  id,
  name,
  contactName,
  phoneNumber,
  email,
  latitude,
  longitude,
  address,
  uploadedImage,
  categories,
  planId,
  image
}) => {
  if (id) {
    if (!isValidObjectID(id)) {
      throwValidationError(CommonErrors.INVALID_ID_PROVIDED)
    }
  }

  if (!name?.trim()) {
    throwValidationError('Name Required')
  }

  if (!contactName?.trim()) {
    throwValidationError('Contact Name Required')
  }

  if (!phoneNumber?.trim()) {
    throwValidationError('Phone Number Required')
  }

  if (!email?.trim()) {
    throwValidationError('Email Required')
  }

  if (!latitude) {
    throwValidationError('Latitude Required')
  }

  if (!longitude) {
    throwValidationError('Longitude Required')
  }

  if (!address?.trim()) {
    throwValidationError('Address Required')
  }

  if (!uploadedImage && !image) {
    throwValidationError('Image Required')
  }

  if (!Array.isArray(categories) || categories.length === 0) {
    throwValidationError('At least one Category ID is required')
  } else if (!categories.every(id => isValidObjectID(id))) {
    throwValidationError('Invalid Category ID provided')
  }

  if (!planId || !isValidObjectID(planId)) {
    throwValidationError('Valid plan ID is required')
  }
}

module.exports = async params => {
  if (params.categories && typeof params.categories === 'string') {
    params.categories = JSON.parse(params.categories)
  }

  await validate(params)

  let dataToSave = null
  if (params.id) {
    dataToSave = await PartnerRepo.findOneData({ deleted: false, _id: params.id })
    if (!dataToSave) {
      throwValidationError(CommonErrors.INVALID_ID_PROVIDED)
    }
  } else {
    dataToSave = PartnerRepo.createNew({
      status: APPROVAL_STATUS.APPROVED
    })
  }

  compareAndUpdateObject({
    objectToUpdate: dataToSave,
    keysToUpdate: [
      'name',
      'contactName',
      'phoneNumber',
      'email',
      'categories',
      'address',
      'description'
    ],
    incomingDataObject: {
      name: params.name,
      contactName: params.contactName,
      phoneNumber: params.phoneNumber,
      email: params.email,
      categories: params.categories,
      address: params.address,
      description: sanitizeHTML(params.description)
    }
  })

  dataToSave.location = {
    type: 'Point',
    coordinates: [params.longitude, params.latitude]
  }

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
    message: params.id ? 'Partner updated successfully' : 'Partner created successfully'
  }
}
