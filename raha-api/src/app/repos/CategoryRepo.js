const Category = require('../models/Category')
const BaseDbRepo = require('../../core/repos/base/base_db_repo_class')

class CategoryRepo extends BaseDbRepo {
  constructor() {
    super(Category)
  }
}

module.exports = new CategoryRepo()
