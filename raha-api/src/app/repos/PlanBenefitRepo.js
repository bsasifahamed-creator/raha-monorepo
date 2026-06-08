const PlanBenefit = require('../models/PlanBenefit')
const BaseDbRepo = require('../../core/repos/base/base_db_repo_class')

class PlanBenefitRepo extends BaseDbRepo {
  constructor() {
    super(PlanBenefit)
  }
}

module.exports = new PlanBenefitRepo()
