const { Types, Schema } = require('mongoose')
const { makeModel } = require('../utility/helpers/mongoose_helper')
const {
  availablePermissions
} = require('../utility/constants/permission_constants')

const ModulePermissionSchema = new Schema({
  permissionModule: {
    type: Types.ObjectId,
    required: true,
    ref: 'PermissionModule'
  },
  subPermissionModule: {
    type: Types.ObjectId,
    ref: 'PermissionModule' //.subModules
  },
  assignedPermissions: {
    type: [String],
    default: [],
    enum: [
      availablePermissions.listPermission,
      availablePermissions.addPermission,
      availablePermissions.updatePermission,
      availablePermissions.deletePermission,
      availablePermissions.exportPermission
    ]
  }
})

module.exports = makeModel({
  modelName: 'UserGroup',
  schemaDefinition: {
    name: {
      type: String,
      required: true,
      trim: true
    },
    adminUserGroup: {
      type: Boolean,
      default: false
    },
    isSuperUser: {
      type: Boolean,
      required: false,
      default: false
    },
    assignedPermissions: {
      type: [ModulePermissionSchema],
      default: []
    },
    deleted: {
      type: Boolean,
      default: false
    }
  },
  transformSchema: userGroupSchema => {
    //get sub Users
    userGroupSchema.virtual('Adminusers', {
      ref: 'Adminuser',
      localField: '_id',
      foreignField: 'usergroup'
    })
    return userGroupSchema
  }
})
