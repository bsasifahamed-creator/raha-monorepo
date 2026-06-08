const PaymentTransaction = require('../models/PaymentTransaction')
const BaseDbRepo = require('../../core/repos/base/base_db_repo_class')

class PaymentTransactionRepo extends BaseDbRepo {
  constructor() {
    super(PaymentTransaction)
  }
}

module.exports = new PaymentTransactionRepo()
