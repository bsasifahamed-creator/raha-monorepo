const OtpRepo = require('../../../app/repos/OtpRepo')
const { hashString } = require('../../utility/helpers/bcrypt_helper')
const { throwValidationError } = require('../../utility/errors/custom_error')
const { sendOtpTemplate } = require('../../../app/utility/whatsapp_api_utility')
const { generateOTP } = require('../../modules/cookee_csrf/utility/general_utility')

const validate = async ({ phoneNumber }) => {
  const validationResponse = { message: '' }

  if (!phoneNumber) {
    validationResponse.message = 'WhatsApp Number Required'
  }

  // TODO: Check if phone number is valid

  return {
    success: !validationResponse.message,
    message: validationResponse.message
  }
}

module.exports.sendOTP = async ({ phoneNumber }) => {
  const trimmedPhone = phoneNumber?.trim()

  const validationResponse = await validate({ phoneNumber: trimmedPhone })
  if (!validationResponse.success) {
    throwValidationError(validationResponse.message)
  }

  const existingOtpData = await OtpRepo.findOneData({ phoneNumber: trimmedPhone })
  if (existingOtpData && existingOtpData.sendCount >= 5) {
    throwValidationError('Too Many Attempts')
  }

  const otp = generateOTP()
  const otpHash = await hashString(otp, 10)

  await OtpRepo.findOneAndUpdate(
    { phoneNumber: trimmedPhone },
    {
      $set: {
        otpHash,
        expiresAt: new Date(Date.now() + 2 * 60 * 1000),
        failedAttempts: 0
      },
      $inc: { sendCount: 1 }
    },
    {
      upsert: true,
      new: true
    }
  )

  // await sendOtpTemplate({ to: `91${trimmedPhone}`, otp })

  return {
    success: true,
    message: existingOtpData ? 'OTP resent successfully' : 'OTP sent successfully'
  }
}
