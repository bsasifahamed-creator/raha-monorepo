const { makeModel } = require('../../core/utility/helpers/mongoose_helper')

module.exports = makeModel({
  modelName: 'Enquiry',
  autoIncrementField: 'refNo',
  schemaDefinition: {
    refNo: Number,
    fullName: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      lowercase: true,
      required: true
    },
    phoneNumber: {
      type: String,
      required: true
    },
    message: {
      type: String
    }
  },

  transformSchema: schema => {
    schema.index({ createdAt: -1 })
    return schema
  }
})
