const Product = require("../models/Config")
const BaseDbRepo = require('../../core/repos/base/base_db_repo_class')

class ConfigRepo extends BaseDbRepo{
    constructor(){
        super(Product)
    }
}

module.exports = new ConfigRepo()