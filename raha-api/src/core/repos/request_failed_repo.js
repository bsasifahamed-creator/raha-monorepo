const BaseDbRepo = require('./base/base_db_repo_class')
//Model File
const module_model = require('../models/RequestFailedAttempt')

class RequestFailedRepo extends BaseDbRepo {
  constructor() {
    super(module_model)
  }
}

module.exports = new RequestFailedRepo()
