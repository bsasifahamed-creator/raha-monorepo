const BaseDbRepo = require('./base/base_db_repo_class')
//Model File
const module_model = require('../models/AdminUserForgotpassword')

class AdminUserForgotpasswordRepo extends BaseDbRepo {
  constructor() {
    super(module_model)
  }
}

module.exports = new AdminUserForgotpasswordRepo()
