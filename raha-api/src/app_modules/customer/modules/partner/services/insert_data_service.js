const PartnerRepo = require('../../../../../app/repos/PartnerRepo')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

const validate = async ({ name, contactName, phoneNumber, email, address }) => {
  if (!name) {
    throwValidationError('Facility Name Required')
  }

  if (!address) {
    throwValidationError('Address Required')
  }

  if (!contactName) {
    throwValidationError('Contact Person Name Required')
  }

  if (!email) {
    throwValidationError('Email Required')
  }

  if (!phoneNumber) {
    throwValidationError('Phone Number Required')
  }
}

module.exports = async params => {
  await validate(params)

  const dataToSave = PartnerRepo.createNew({
    name: params.name,
    address: params.address,
    contactName: params.contactName,
    email: params.email,
    phoneNumber: params.phoneNumber
  })

  await dataToSave.save()

  return {
    // addedData: dataToSave.toJSON(),
    message: 'New Partner Request Added'
  }
}
