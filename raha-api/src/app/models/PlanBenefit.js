const { Types, Schema } = require('mongoose')
const { makeModel } = require('../../core/utility/helpers/mongoose_helper')

const BenefitSchema = new Schema({
  name: { type: String, required: true },
  description: String
})

module.exports = makeModel({
  modelName: 'PlanBenefit',
  autoIncrementField: 'refNo',
  schemaDefinition: {
    refNo: Number,
    plan: {
      type: Types.ObjectId,
      ref: 'Plan',
      required: true,
      index: true
    },
    category: {
      type: Types.ObjectId,
      ref: 'Category',
      required: true,
      index: true
    },
    discountPercentage: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
      max: 100
    },
    benefits: [BenefitSchema],
    active: {
      type: Boolean,
      default: true
    }
  },

  transformSchema: schema => {
    schema.index({ createdAt: -1 })
    schema.index({ plan: 1, category: 1 }, { unique: true })
    return schema
  }
})
