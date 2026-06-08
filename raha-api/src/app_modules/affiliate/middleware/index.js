const ModuleConstants = require('../utility/module_constants')
const AffiliateRepo = require('../../../app/repos/AffiliateRepo')
const BaseModuleMW = require('../../../routers/helper_classes/module_middleware')

class AffiliateMW extends BaseModuleMW {
    async checkProfileToken(ip_address, token) {
    const { user, success } = await AffiliateRepo.checkAuthTokenDetailed(token)
    if (!success) {
      await this.insertRequestFailed(ip_address)
    }

    return {
      user,
      userFound: true,
      accessToken: token
    }
  }
}

module.exports = new AffiliateMW(
  ModuleConstants.MC_API_ACCESS_TOKEN_KEY,
  ModuleConstants.MC_API_TOKEN_VALID_KEY,
  ModuleConstants.MC_TOKEN_VALID_GENERAL_ROUTE,
  true
)
