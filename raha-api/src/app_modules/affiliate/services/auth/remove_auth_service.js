const AffiliateRepo = require('../../../../app/repos/AffiliateRepo')

module.exports = async ({ accessToken = '', userId, remove_all = false }) => {
  const affiliate = await AffiliateRepo.getSingleValidData({ _id: userId })

  affiliate.removeAuthToken(accessToken, remove_all)

  return {
    loggedOut: true,
    message: 'Affiliate logged out successfully'
  }
}
