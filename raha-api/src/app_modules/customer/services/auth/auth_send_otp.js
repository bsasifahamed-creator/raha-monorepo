const CustomerRepo = require('../../../../app/repos/CustomerRepo')
const { sendOTP } = require('../../../../core/services/otp/send_otp_service')
const { throwValidationError } = require('../../../../core/utility/errors/custom_error')

module.exports = async ({ phoneNumber, action = 'login' }) => {
  if (action === 'login') {
    const customer = await CustomerRepo.findOneData({ phoneNumber })

    if (!customer) {
      throwValidationError('Member not found. Please register first.')
    }
  }

  return sendOTP({ phoneNumber })
}
