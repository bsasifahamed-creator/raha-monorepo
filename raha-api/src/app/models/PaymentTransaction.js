const { Types } = require('mongoose')
const { makeModel } = require('../../core/utility/helpers/mongoose_helper')
const { PAYMENT_STATUS } = require('../utility/constants/payment_constants')

module.exports = makeModel({
  modelName: 'PaymentTransaction',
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
    planPurchase: {
      type: Types.ObjectId,
      ref: 'PlanPurchase'
    },
    affiliate: {
      type: Types.ObjectId,
      ref: 'Affiliate',
      index: true
    },
    planName: {
      type: String,
      required: true
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    vatPercentage: {
      type: Number,
      required: true
    },
    vatAmount: {
      type: Number,
      required: true
    },
    totalAmount: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      required: true,
      default: 'aed',
      lowercase: true
    },
    stripeSessionId: {
      type: String,
      required: true,
      index: true
    },
    stripePaymentId: {
      type: String,
      sparse: true,
      index: true
    },
    paymentStatus: {
      type: String,
      enum: Object.values(PAYMENT_STATUS),
      default: PAYMENT_STATUS.PENDING,
      index: true
    },
    failureReason: {
      type: String
    },
    customerEmail: {
      type: String,
      trim: true,
      lowercase: true
    },
    customerPhone: {
      type: String,
      trim: true
    },
    metadata: {
      type: Object,
      default: {}
    }
  },

  transformSchema: schema => {
    schema.index({ createdAt: -1 })
    schema.index({ customer: 1, paymentStatus: 1 })
    schema.index({ stripeSessionId: 1 }, { unique: true })
    return schema
  }
})
