const AuthBaseRepo = require('./base/auth_base_repo')
//Model File
const module_model = require('../models/Appconfig')

class AppConfigRepo extends AuthBaseRepo {
  constructor() {
    super(module_model)
  }
}

module.exports = new AppConfigRepo()
