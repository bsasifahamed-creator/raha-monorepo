const AffiliateRepo = require('../../../../app/repos/AffiliateRepo')
const { verifyOTP } = require('../../../../core/services/otp/verify_otp_service')
const { throwValidationError } = require('../../../../core/utility/errors/custom_error')
const { AFFILIATE_STATUS } = require('../../../../app/utility/constants/affiliate_constants')

module.exports = async ({ phoneNumber, otp }) => {
  const trimmedPhone = await verifyOTP({ phoneNumber, otp })

  const dataToSave = await AffiliateRepo.findOneData({ phoneNumber: trimmedPhone })
  if (!dataToSave) {
    throwValidationError('Affiliate not found. Please register first.')
  }

  if (dataToSave.status === AFFILIATE_STATUS.PENDING) {
    dataToSave.status = AFFILIATE_STATUS.VERIFIED
  }

  const accessToken = await AffiliateRepo.makeAuth(dataToSave)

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
