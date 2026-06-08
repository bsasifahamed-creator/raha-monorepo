const { Types } = require('mongoose')
const { makeModel } = require('../../core/utility/helpers/mongoose_helper')
const { APPROVAL_STATUS } = require('../utility/constants/approval_constants')

module.exports = makeModel({
  modelName: 'Partner',
  autoIncrementField: 'refNo',
  schemaDefinition: {
    refNo: Number,
    name: {
      type: String,
      required: true,
      trim: true
    },
    contactName: {
      type: String,
      required: true,
      trim: true
    },
    phoneNumber: {
      type: String,
      required: true,
      index: true
    },
    email: {
      type: String,
      lowercase: true,
      required: true
    },
    categories: [
      {
        type: Types.ObjectId,
        ref: 'Category'
      }
    ],
    plans: [
      {
        type: Types.ObjectId,
        ref: 'Plan'
      }
    ],
    address: {
      type: String
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: {
        type: [Number], // [lng, lat]
        index: '2dsphere'
      }
    },
    description: {
      type: String
    },
    image: {
      type: String
    },
    status: {
      type: String,
      enum: Object.values(APPROVAL_STATUS),
      default: APPROVAL_STATUS.PENDING,
      index: true
    },
    active: {
      type: Boolean,
      default: true
    }
  },

  transformSchema: schema => {
    schema.index({ createdAt: -1 })
    schema.index({ categories: 1 })
    schema.index({ name: 'text', contactName: 'text', email: 'text' })
    return schema
  }
})
