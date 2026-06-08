const Visit = require('../models/Visit')
const BaseDbRepo = require('../../core/repos/base/base_db_repo_class')

class VisitRepo extends BaseDbRepo {
  constructor() {
    super(Visit)
  }
}

module.exports = new VisitRepo()
