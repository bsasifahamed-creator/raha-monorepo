const {
  makeModelWithoutSoftDeleteAndActive
} = require('../../core/utility/helpers/mongoose_helper')

module.exports = makeModelWithoutSoftDeleteAndActive({
  modelName: 'Config',
  schemaDefinition: {},

  transformSchema: schema => {
    return schema
  }
})
