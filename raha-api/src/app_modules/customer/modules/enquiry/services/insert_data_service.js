const EnquiryRepo = require('../../../../../app/repos/EnquiryRepo')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

const validate = async ({ firstName, lastName, phoneNumber, email, message }) => {
  if (!firstName) {
    throwValidationError('First Name Required')
  }

  if (!lastName) {
    throwValidationError('Last Name Required')
  }

  if (!email) {
    throwValidationError('Email Required')
  }

  if (!phoneNumber) {
    throwValidationError('Phone Number Required')
  }

  if (!message) {
    throwValidationError('Message Required')
  }
}

module.exports = async params => {
  await validate(params)

  const dataToSave = EnquiryRepo.createNew({
    fullName: `${params.firstName} ${params.lastName}`,
    email: params.email,
    phoneNumber: params.phoneNumber,
    message: params.message
  })

  await dataToSave.save()

  return {
    // addedData: dataToSave.toJSON(),
    message: 'New Enquiry Added'
  }
}
