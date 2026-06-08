const { makeModel } = require('../utility/helpers/mongoose_helper')
module.exports = makeModel({
  modelName: 'RequestFailedAttempt',
  schemaDefinition: {
    ip_address: {
      type: String,
      required: true,
      trim: true
    },
    request_time: {
      type: Date,
      default: Date.now
    }
  }
})
