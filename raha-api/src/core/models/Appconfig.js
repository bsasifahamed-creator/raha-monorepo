const { makeModel } = require('../utility/helpers/mongoose_helper')
module.exports = makeModel({
  modelName: 'Appconfig',
  schemaDefinition: {
    site_key: {
      type: String,
      required: true,
      trim: true
    },
    site_value: {
      type: String,
      required: true,
      trim: true
    },
    primary_config: {
      type: Boolean,
      required: false,
      default: false
    }
  }
})
