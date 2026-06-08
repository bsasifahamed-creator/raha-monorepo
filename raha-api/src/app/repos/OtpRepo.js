const Otp = require('../models/Otp')
const BaseDbRepo = require('../../core/repos/base/base_db_repo_class')

class OtpRepo extends BaseDbRepo {
  constructor() {
    super(Otp)
  }
}

module.exports = new OtpRepo()
