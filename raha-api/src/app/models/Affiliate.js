const { Types } = require('mongoose')
const { makeModel } = require('../../core/utility/helpers/mongoose_helper')
const { AFFILIATE_STATUS } = require('../utility/constants/affiliate_constants')
const mongoose_auth_token_plugin = require('../../core/utility/helpers/mongoose_auth_token_plugin')

module.exports = makeModel({
  modelName: 'Affiliate',
  autoIncrementField: 'refNo',
  schemaDefinition: {
    refNo: Number,
    name: {
      type: String,
      required: true,
      trim: true
    },
    phoneNumber: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    location: {
      type: String,
      required: true
    },
    tlNumber: {
      type: String,
      required: true
    },
    affiliateType: {
      type: Types.ObjectId,
      ref: 'AffiliateType',
      // required: true,
      index: true
    },
    active: {
      type: Boolean,
      default: true
    },
    status: {
      type: String,
      enum: Object.values(AFFILIATE_STATUS),
      default: AFFILIATE_STATUS.PENDING,
      index: true
    }
  },

  transformSchema: schema => {
    schema.index({ createdAt: -1 })
    schema.index({ name: 'text' })

    schema.plugin(mongoose_auth_token_plugin)

    return schema
  }
})
