const { Types } = require('mongoose')
const { makeModel } = require('../../core/utility/helpers/mongoose_helper')
const { PAYMENT_STATUS } = require('../utility/constants/payment_constants')

module.exports = makeModel({
  modelName: 'PlanPurchase',
  autoIncrementField: 'refNo',
  schemaDefinition: {
    refNo: Number,
    customer: {
      type: Types.ObjectId,
      ref: 'Customer',
      required: true,
      index: true
    },
    plan: {
      type: Types.ObjectId,
      ref: 'Plan',
      required: true,
      index: true
    },
    planName: {
      type: String,
      required: true
    },
    planAmount: {
      type: Number,
      required: true
    },
    vatPercentage: {
      type: Number,
      required: true
    },
    vatAmount: {
      type: Number,
      required: true
    },
    totalPaid: {
      type: Number,
      required: true
    },
    orderId: {
      type: String,
      required: true
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    },
    affiliate: {
      type: Types.ObjectId,
      ref: 'Affiliate'
    },
    affiliatePlanAmount: {
      type: Number
    },
    affiliateRevenue: {
      type: Number
    },
    platformRevenue: {
      type: Number
    },
    paymentStatus: {
      type: String,
      enum: Object.values(PAYMENT_STATUS),
      default: PAYMENT_STATUS.PENDING,
      index: true
    },
    isSuperseded: {
      type: Boolean,
      default: false
    }
  },

  transformSchema: schema => {
    schema.index({ createdAt: -1 })
    schema.index({ customer: 1, plan: 1 })
    schema.index({ affiliate: 1 })
    return schema
  }
})
