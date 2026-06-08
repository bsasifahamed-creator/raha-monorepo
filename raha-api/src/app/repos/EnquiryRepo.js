const Enquiry = require('../models/Enquiry')
const BaseDbRepo = require('../../core/repos/base/base_db_repo_class')

class EnquiryRepo extends BaseDbRepo {
  constructor() {
    super(Enquiry)
  }
}

module.exports = new EnquiryRepo()
