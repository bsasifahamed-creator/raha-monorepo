const PlanPurchase = require('../models/PlanPurchase')
const BaseDbRepo = require('../../core/repos/base/base_db_repo_class')

class PlanPurchaseRepo extends BaseDbRepo {
  constructor() {
    super(PlanPurchase)
  }
}

module.exports = new PlanPurchaseRepo()
