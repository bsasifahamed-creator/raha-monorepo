const Plan = require('../models/Plan')
const BaseDbRepo = require('../../core/repos/base/base_db_repo_class')

class PlanRepo extends BaseDbRepo {
  constructor() {
    super(Plan)
  }

  async getSelectedPlan(id) {
    return this.findOneData({
      deleted: false,
      active: true,
      _id: id
    })
  }

  async getPlansByTier(tier) {
    return this.findData(
      {
        deleted: false,
        active: true,
        tier: { $gte: tier }
      },
      { _id: 1, tier: 1 }
    )
  }
}

module.exports = new PlanRepo()
