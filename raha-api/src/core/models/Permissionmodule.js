const { makeModel } = require('../utility/helpers/mongoose_helper')
const {
  availablePermissions
} = require('../utility/constants/permission_constants')

const ModuleSchema = {
  moduleName: {
    type: String,
    required: true
  },
  displayName: {
    type: String,
    required: true
  },
  availablePermissions: {
    type: [String],
    default: function(){
      return this?.subModules?.length ? undefined : []
    },
    enum: availablePermissions
  }
}

module.exports = makeModel({
  modelName: 'PermissionModule',
  schemaDefinition: {
    ...ModuleSchema,
    subModules: {
      type: [ModuleSchema],
      default: undefined
    }
  }
})
