const AffiliateRepo = require('../../../../../app/repos/AffiliateRepo')
const { compareAndUpdateObject } = require('../../../../../core/utility/obj_utility')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')

const validate = async ({ name, phoneNumber, location, tlNumber, affiliateType }) => {
  if (!name?.trim()) {
    throwValidationError('Name Required')
  }

  if (!phoneNumber?.trim()) {
    throwValidationError('Phone Number Required')
  }

  if (!location?.trim()) {
    throwValidationError('Location Required')
  }

  if (!tlNumber?.trim()) {
    throwValidationError('TL Number Required')
  }

  if (!affiliateType || !isValidObjectID(affiliateType)) {
    throwValidationError('Valid Affiliate Type is required')
  }
}

module.exports = async params => {
  await validate(params)

  const existingWithSamePhone = await AffiliateRepo.findOneData({
    deleted: false,
    phoneNumber: params.phoneNumber
  })

  if (existingWithSamePhone) {
    throwValidationError('Phone Number already exists')
  }

  const dataToSave = AffiliateRepo.createNew()

  compareAndUpdateObject({
    objectToUpdate: dataToSave,
    keysToUpdate: ['name', 'phoneNumber', 'location', 'tlNumber', 'affiliateType'],
    incomingDataObject: {
      name: params.name,
      phoneNumber: params.phoneNumber,
      location: params.location,
      tlNumber: params.tlNumber,
      affiliateType: params.affiliateType
    }
  })

  await dataToSave.save()

  return {
    addedData: dataToSave.toJSON(),
    message: 'Affiliate created successfully'
  }
}
