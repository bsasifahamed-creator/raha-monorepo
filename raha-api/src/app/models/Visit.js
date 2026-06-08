const { Types } = require('mongoose')
const { makeModel } = require('../../core/utility/helpers/mongoose_helper')

module.exports = makeModel({
  modelName: 'Visit',
  schemaDefinition: {
    customer: {
      type: Types.ObjectId,
      ref: 'Customer',
      required: true
    },
    plan: {
      type: Types.ObjectId,
      ref: 'Plan'
    },
    planName: {
      type: String
    },
    partner: {
      type: Types.ObjectId,
      ref: 'Partner'
    },
    visitDate: {
      type: Date,
      default: Date.now
    }
  },

  transformSchema: schema => {
    schema.index({ customer: 1 })
    schema.index({ partner: 1 })
    schema.index({ visitDate: -1 })
    return schema
  }
})
