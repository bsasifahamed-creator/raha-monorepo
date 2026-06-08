const Partner = require('../models/Partner')
const BaseDbRepo = require('../../core/repos/base/base_db_repo_class')

class PartnerRepo extends BaseDbRepo {
  constructor() {
    super(Partner)
  }
}

module.exports = new PartnerRepo()
