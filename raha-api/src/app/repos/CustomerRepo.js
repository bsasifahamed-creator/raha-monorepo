const Customer = require('../models/Customer')
const BaseDbRepo = require('../../core/repos/base/base_db_repo_class')

class CustomerRepo extends BaseDbRepo {
  constructor() {
    super(Customer)
  }

  async makeAuth(customerDoc, single_auth) {
    return await customerDoc.generateAuthToken('customer', single_auth)
  }

  async removeAuthToken(token, remove_all = false) {
    return await Customer.removeAuthToken(token, remove_all)
  }

  async checkAuthTokenDetailed(authTokenToCheck) {
    return await Customer.checkAuthProfileToken(authTokenToCheck, 'customer')
  }
}

module.exports = new CustomerRepo()
