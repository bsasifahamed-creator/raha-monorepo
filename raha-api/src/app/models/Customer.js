const { Types } = require('mongoose')
const { makeModel } = require('../../core/utility/helpers/mongoose_helper')
const mongoose_auth_token_plugin = require('../../core/utility/helpers/mongoose_auth_token_plugin')

module.exports = makeModel({
  modelName: 'Customer',
  autoIncrementField: 'refNo',
  schemaDefinition: {
    refNo: Number,
    fullName: {
      type: String,
      trim: true
    },
    phoneNumber: {
      type: String,
      index: true,
      required: true,
      unique: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true
    },
    activePlan: {
      name: {
        type: String
      },
      plan: {
        type: Types.ObjectId,
        ref: 'Plan'
      },
      startDate: {
        type: Date
      },
      endDate: {
        type: Date
      },
      cardImageUrl: {
        type: String
      }
    },
    dateOfBirth: {
      type: Date
    },
    emiratesId: {
      type: String
    },
    documents: [
      {
        path: {
          type: String,
          required: true
        },
        fileName: {
          type: String,
          required: true
        }
      }
    ],
    active: {
      type: Boolean,
      default: true
    }
  },

  transformSchema: schema => {
    schema.index({ createdAt: -1 })
    schema.index({ fullName: 'text', email: 'text' })
    schema.index({ activePlan: 1 })

    schema.plugin(mongoose_auth_token_plugin)

    return schema
  }
})
