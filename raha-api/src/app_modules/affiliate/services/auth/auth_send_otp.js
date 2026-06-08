const AffiliateRepo = require('../../../../app/repos/AffiliateRepo')
const { sendOTP } = require('../../../../core/services/otp/send_otp_service')
const { throwValidationError } = require('../../../../core/utility/errors/custom_error')
const { AFFILIATE_STATUS } = require('../../../../app/utility/constants/affiliate_constants')

// action: login, register
module.exports = async ({ phoneNumber, action = 'login' }) => {
  const trimmedPhone = phoneNumber?.trim()

  if (action === 'login') {
    const affiliate = await AffiliateRepo.findOneData({
      phoneNumber: trimmedPhone,
      status: AFFILIATE_STATUS.VERIFIED
    })

    if (!affiliate || affiliate?.status !== AFFILIATE_STATUS.VERIFIED) {
      throwValidationError('Affiliate not found. Please register first.')
    }

    if (!affiliate.active) {
      throwValidationError('Your account has been disabled.')
    }
  }

  return sendOTP({ phoneNumber: trimmedPhone })
}
