const PlanRepo = require('../../../../../app/repos/PlanRepo')
const { CommonErrors } = require('../../../utility/error_messages')
const { compareAndUpdateObject } = require('../../../../../core/utility/obj_utility')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

const validate = async ({ id, amount, affiliateAmount }) => {
  const validationResponse = { message: '' }

  if (id) {
    if (!isValidObjectID(id)) {
      validationResponse.message = CommonErrors.INVALID_ID_PROVIDED
    }
  }

  if (amount === undefined || amount === null || isNaN(amount)) {
    validationResponse.message = 'Amount Required and must be a number'
  }

  if (affiliateAmount === undefined || affiliateAmount === null || isNaN(affiliateAmount)) {
    validationResponse.message = 'Affiliate Amount Required and must be a number'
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
    dataToSave = await PlanRepo.findOneData({ deleted: false, _id: params.id })
    if (!dataToSave) {
      throwValidationError(CommonErrors.INVALID_ID_PROVIDED)
    }
  } else {
    dataToSave = PlanRepo.createNew()
  }

  compareAndUpdateObject({
    objectToUpdate: dataToSave,
    keysToUpdate: ['amount', 'affiliateAmount'],
    incomingDataObject: {
      amount: params.amount,
      affiliateAmount: params.affiliateAmount
    }
  })

  await dataToSave.save()

  return {
    addedData: dataToSave.toJSON(),
    message: params.id ? 'Plan updated successfully' : 'Plan created successfully'
  }
}
