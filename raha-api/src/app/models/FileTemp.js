const { makeModelWithoutSoftDeleteAndActive } = require('../../core/utility/helpers/mongoose_helper')

module.exports = makeModelWithoutSoftDeleteAndActive({
  modelName: 'FileTemp',
  schemaDefinition: {
    fileName: {
      type: String,
      required: false,
      trim: true,
      default: ''
    }
  }
})
