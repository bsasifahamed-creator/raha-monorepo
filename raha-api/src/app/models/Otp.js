const { makeModel } = require('../../core/utility/helpers/mongoose_helper')

module.exports = makeModel({
  modelName: 'Otp',
  autoIncrementField: 'refNo',
  schemaDefinition: {
    refNo: Number,
    phoneNumber: {
      type: String,
      required: true,
      index: true
    },
    otpHash: {
      type: String,
      required: true,
      trim: true
    },
    expiresAt: {
      type: Date,
      required: true,
      index: { expires: 0 }
    },
    failedAttempts: {
      type: Number,
      default: 0
    },
    sendCount: {
      type: Number,
      default: 0
    }
  },

  transformSchema: schema => {
    schema.index({ createdAt: -1 })
    return schema
  }
})
