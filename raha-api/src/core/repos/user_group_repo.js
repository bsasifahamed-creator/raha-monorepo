const BaseDbRepo = require('./base/base_db_repo_class')
//Model File
const userGroupModel = require('../models/Usergroup')

class UserGroupRepo extends BaseDbRepo {
  constructor() {
    super(userGroupModel)
  }
}

module.exports = new UserGroupRepo()
