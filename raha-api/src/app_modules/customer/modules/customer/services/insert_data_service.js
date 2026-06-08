const CustomerRepo = require('../../../../../app/repos/CustomerRepo')
const { CommonErrors } = require('../../../../admin/utility/error_messages')
const { compareAndUpdateObject } = require('../../../../../core/utility/obj_utility')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

const validate = async ({ id, fullName, phoneNumber, email, dateOfBirth, isRegister = false }) => {
  const validationResponse = { message: '' }
  if (id) {
    if (!isValidObjectID(id)) {
      validationResponse.message = CommonErrors.INVALID_ID_PROVIDED
    }
  }

  if (!fullName) {
    validationResponse.message = 'Name Required'
  }

  if (!phoneNumber) {
    validationResponse.message = 'WhatsApp Number Required'
  }

  if (!email) {
    validationResponse.message = 'Email Required'
  }

  if (!isRegister) {
    if (!dateOfBirth) {
      validationResponse.message = 'Date of Birth Required'
    }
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

  let dataToSave = await CustomerRepo.findOneData({
    deleted: false,
    phoneNumber: params.phoneNumber
  })

  const isNewCustomer = !dataToSave
  if (isNewCustomer) {
    dataToSave = CustomerRepo.createNew()
  }

  compareAndUpdateObject({
    objectToUpdate: dataToSave,
    keysToUpdate: ['fullName', 'phoneNumber', 'email'],
    incomingDataObject: {
      fullName: params.fullName,
      phoneNumber: params.phoneNumber,
      email: params.email
    }
  })

  if (params.dateOfBirth) {
    dataToSave.dateOfBirth = params.dateOfBirth
  }

  if (params.emiratesId) {
    dataToSave.emiratesId = params.emiratesId
  }

  await dataToSave.save()

  return {
    addedData: dataToSave.toJSON(),
    message: isNewCustomer ? 'Customer updated successfully' : 'Customer created successfully'
  }
}
