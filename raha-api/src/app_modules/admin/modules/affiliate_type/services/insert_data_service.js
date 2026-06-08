const AffiliateTypeRepo = require('../../../../../app/repos/AffiliateTypeRepo')
const { CommonErrors } = require('../../../utility/error_messages')
const { compareAndUpdateObject } = require('../../../../../core/utility/obj_utility')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

const validate = async ({ id, name }) => {
  if (id) {
    if (!isValidObjectID(id)) {
      throwValidationError(CommonErrors.INVALID_ID_PROVIDED)
    }
  }

  if (!name?.trim()) {
    throwValidationError('Name Required')
  }
}

module.exports = async params => {
  await validate(params)

  let dataToSave = null
  if (params.id) {
    dataToSave = await AffiliateTypeRepo.findOneData({ deleted: false, _id: params.id })
    if (!dataToSave) {
      throwValidationError(CommonErrors.INVALID_ID_PROVIDED)
    }
  } else {
    dataToSave = AffiliateTypeRepo.createNew()
  }

  compareAndUpdateObject({
    objectToUpdate: dataToSave,
    keysToUpdate: ['name'],
    incomingDataObject: {
      name: params.name
    }
  })

  await dataToSave.save()

  return {
    addedData: dataToSave.toJSON(),
    message: params.id
      ? 'Affiliate type updated successfully'
      : 'Affiliate type created successfully'
  }
}
