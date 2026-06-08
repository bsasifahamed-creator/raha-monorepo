const { makeModel } = require('../../core/utility/helpers/mongoose_helper')

module.exports = makeModel({
  modelName: 'AffiliateType',
  autoIncrementField: 'refNo',
  schemaDefinition: {
    refNo: Number,
    name: {
      type: String,
      required: true,
      trim: true
    },
    active: {
      type: Boolean,
      default: true
    }
  },

  transformSchema: schema => {
    schema.index({ createdAt: -1 })
    schema.index({ name: 1 })

    return schema
  }
})
