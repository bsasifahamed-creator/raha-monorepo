const Affiliate = require('../models/Affiliate')
const BaseDbRepo = require('../../core/repos/base/base_db_repo_class')

class AffiliateRepo extends BaseDbRepo {
  constructor() {
    super(Affiliate)
  }

  async makeAuth(affiliateDoc, single_auth) {
    return await affiliateDoc.generateAuthToken('affiliate', single_auth)
  }

  async removeAuthToken(token, remove_all = false) {
    return await Affiliate.removeAuthToken(token, remove_all)
  }

  async checkAuthTokenDetailed(authTokenToCheck) {
    return await Affiliate.checkAuthProfileToken(authTokenToCheck, 'affiliate')
  }
}

module.exports = new AffiliateRepo()
