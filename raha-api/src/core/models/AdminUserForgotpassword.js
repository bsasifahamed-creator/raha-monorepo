const { Types } = require('mongoose')
const {makeModelWithoutSoftDeleteAndActive } = require('../utility/helpers/mongoose_helper')

module.exports = makeModelWithoutSoftDeleteAndActive({
  modelName: 'AdminUserForgotpassword',
  schemaDefinition: {
    user: {
      type: Types.ObjectId,
      required: true,
      ref: 'AdminUser'
    },
    token: {
      type: String,
      required: true,
      trim: true
    },
    valid: {
      type: Boolean,
      default: true
    },
    resetSuccess: {
      type: Boolean,
      default: false
    }
  }
})
