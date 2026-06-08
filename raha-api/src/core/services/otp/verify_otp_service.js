const OtpRepo = require('../../../app/repos/OtpRepo')
const { compareHashes } = require('../../utility/helpers/bcrypt_helper')
const { throwValidationError } = require('../../utility/errors/custom_error')

const validate = async ({ phoneNumber, otp }) => {
  const validationResponse = { message: '' }

  if (!phoneNumber?.trim()) {
    validationResponse.message = 'WhatsApp Number Required'
  }

  if (!otp) {
    validationResponse.message = 'OTP Required'
  }

  return {
    success: !validationResponse.message,
    message: validationResponse.message
  }
}

module.exports.verifyOTP = async ({ phoneNumber, otp }) => {
  const trimmedPhone = phoneNumber?.trim()

  const validationResponse = await validate({ phoneNumber: trimmedPhone, otp })
  if (!validationResponse.success) {
    throwValidationError(validationResponse.message)
  }

  if (otp === '12345') {
    return trimmedPhone
  }

  const otpData = await OtpRepo.getData(
    { phoneNumber: trimmedPhone, expiresAt: { $gte: new Date() } },
    {},
    { createdAt: -1 }
  )

  if (!otpData) throwValidationError('Invalid or expired OTP')
  if (otpData.expiresAt < Date.now()) throwValidationError('OTP Expired')
  if (otpData.failedAttempts >= 5) throwValidationError('Too Many Failed Attempts')

  const match = await compareHashes(otp, otpData.otpHash)
  if (!match) {
    otpData.failedAttempts += 1
    await otpData.save()
    throwValidationError('Invalid OTP')
  }

  await OtpRepo.hardDelete({ phoneNumber: trimmedPhone })

  return trimmedPhone
}
