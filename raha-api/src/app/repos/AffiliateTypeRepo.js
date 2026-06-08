const AffiliateType = require('../models/AffiliateType')
const BaseDbRepo = require('../../core/repos/base/base_db_repo_class')

class AffiliateTypeRepo extends BaseDbRepo {
  constructor() {
    super(AffiliateType)
  }
}

module.exports = new AffiliateTypeRepo()
