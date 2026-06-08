const { makeModel } = require('../../core/utility/helpers/mongoose_helper')

module.exports = makeModel({
  modelName: 'Plan',
  autoIncrementField: 'refNo',
  schemaDefinition: {
    refNo: Number,
    name: {
      type: String,
      required: true,
      trim: true
    },
    tier: {
      type: Number
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    affiliateAmount: {
      type: Number
    },
    active: {
      type: Boolean,
      default: true
    }
  },

  transformSchema: schema => {
    schema.index({ createdAt: -1 })
    return schema
  }
})
