const CustomerRepo = require('../../../../app/repos/CustomerRepo')
const { verifyOTP } = require('../../../../core/services/otp/verify_otp_service')

module.exports = async ({ phoneNumber, otp }) => {
  const trimmedPhone = await verifyOTP({ phoneNumber, otp })

  let dataToSave = null
  dataToSave = await CustomerRepo.findOneData({ phoneNumber: trimmedPhone })
  if (!dataToSave) {
    dataToSave = CustomerRepo.createNew({
      phoneNumber: trimmedPhone
    })
  }

  const accessToken = await CustomerRepo.makeAuth(dataToSave)

  await dataToSave.save()

  return {
    success: true,
    message: 'OTP verified successfully',
    data: {
      user: dataToSave.toJSON(),
      accessToken: accessToken
    }
  }
}
