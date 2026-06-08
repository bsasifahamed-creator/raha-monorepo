const { Schema, model } = require('mongoose')
const validator = require('validator')
const { generate_random_string } = require('../utility/string_utility')
const { Types } = require('mongoose')
const {
  MC_MAX_ALLOWED_LOGGED_IN_DEVICES_SIMULTANEOUSLY
} = require('../../app_modules/admin/utility/module_constants')
const { signPayload, verifyToken } = require('../utility/helpers/jwt_helper')
const { getDateMonthsAfter, isFuture } = require('../utility/date_utility')
const {
  hashPassword,
  compareHashes
} = require('../utility/helpers/bcrypt_helper')

const TokenSchema = new Schema(
  {
    token: {
      type: String,
      required: true
    },
    expiryTime: {
      type: Date,
      required: true,
      default: Date.now
    },
    lastLoggedIn: {
      type: Date,
      required: false,
      default: Date.now
    },
    firebaseToken: {
      type: String,
      required: false,
      default: ''
    },
    clientIdentity: {
      clientType: {
        type: String,
        required: false
      },
      userAgent: {
        type: String,
        required: false
      }
    }
  },
  { timestamps: true }
)

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      trim: true,
      // unique: true,
      index: true,
      lowercase: true,
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error('Invalid Email')
        }
      }
    },
    password: {
      type: String,
      required: false,
      trim: true,
      minlength: 3
      // validate(value) {
      //   if (value.toLowerCase().includes('password')) {
      //     throw new Error('Password must be strong')
      //   }
      // }
    },
    active: {
      type: Boolean,
      default: true,
      index: true
    },
    image: {
      type: String,
      trim: true,
      default: ''
    },
    lastLoggedIn: {
      type: Date,
      default: Date.now
    },
    tokens: {
      type: [TokenSchema],
      default: []
    },
    usergroup: {
      type: Types.ObjectId,
      required: false,
      ref: 'UserGroup',
      index: true
    },
    deleted: {
      type: Boolean,
      default: false,
      index: true
    }
  },
  {
    timestamps: true
  }
)

//Get Public Methods
userSchema.methods.toJSON = function () {
  const user = this
  const userObject = user.toObject()
  delete userObject.password
  delete userObject.tokens
  delete userObject.__v
  return userObject
}

///check login
userSchema.statics.findByCredentials = async function (email, password) {
  const user = await this.findOne({ email: email })
  const isMatch = await compareHashes(password, user.password)
  if (isMatch) {
    return user
  }
  return null
}

//Hash the plane text before saving -middleware

userSchema.pre('save', async function (next) {
  if (this.isModified('password')) {
    this.password = await hashPassword(this.password)
  }
  return next()
})

///make login
userSchema.statics.authFindByCredentials = async function (email, password) {
  const user = await this.findOne({
    email: email,
    active: true
  }).populate('usergroup', 'name active assignedPermissions isSuperUser')

  if (user) {
    const isMatch = await compareHashes(password, user.password)
    if (isMatch) {
      return user
    }
  }
  return null
}

///
userSchema.statics.generateAuthTokenUserId = async function (
  id = '',
  single_auth = true
) {
  const user = await this.findOne({ _id: id })
  if (user) {
    return user.generateAuthToken(single_auth)
  }
}

const manageFirebaseToken = (setNewToken = false) => {
  return async function (accessToken, newFBToken = null) {
    const decoded = verifyToken(accessToken)
    if (this.tokens && this.tokens.length) {
      const token_id = decoded.token_id
      let index = this.tokens.findIndex(t => t.token_id == token_id)
      if (index >= 0) {
        if (setNewToken) {
          this.tokens[index].firebaseToken = newFBToken
          await this.save()
        }
        return this.tokens[index].firebaseToken
      }
    }
    return null
  }
}

userSchema.methods.getFirebaseToken = manageFirebaseToken()
userSchema.methods.setFirebaseToken = manageFirebaseToken(true)

userSchema.methods.generateAuthToken = async function (single_auth) {
  const generatedToken = generate_random_string(256)
  const newToken = this.tokens.create({
    token: await hashPassword(generatedToken),
    expiryTime: getDateMonthsAfter(6)
  })
  if (!single_auth) {
    const existingTokens = this.tokens.slice(
      0,
      MC_MAX_ALLOWED_LOGGED_IN_DEVICES_SIMULTANEOUSLY - 1
    )
    this.tokens = [newToken, ...existingTokens]
  } else {
    this.tokens = [newToken]
  }
  await this.save()
  return signPayload({
    _id: this._id,
    token: generatedToken,
    tokenId: newToken._id
  })
}

userSchema.statics.checkAuthProfileToken = async function (token) {
  const checkResponse = {
    success: false,
    expired: false,
    user: null
  }

  const decoded = verifyToken(token)
  const admin = await this.findOne({
    _id: decoded._id,
    active: true
  }).populate({
    path: 'usergroup',
    select: { name: 1, active: 1, assignedPermissions: 1, isSuperUser: 1 },
    populate: {
      path: 'assignedPermissions.permissionModule',
      select: { moduleName: 1, subModules: 1 }
    }
  })

  if (admin && admin.usergroup.active) {
    const tokenEntryForIdInToken = admin.tokens.find(
      eachToken => String(eachToken._id) == decoded.tokenId
    )
    if (
      tokenEntryForIdInToken &&
      compareHashes(token, tokenEntryForIdInToken.token)
    ) {
      if (isFuture(tokenEntryForIdInToken.expiryTime)) {
        tokenEntryForIdInToken.expiryTime = getDateMonthsAfter(6)
        await admin.save()
        checkResponse.user = admin
        checkResponse.success = true
      } else {
        checkResponse.expired = true
      }
    }
  }
  return checkResponse
}

const tokenRemovalMethod = (removeExcept = false, removeOnly = false) => {
  return async function (token = null, remove_all = false) {
    const decoded = verifyToken(token)
    if (this?.tokens?.length) {
      this.tokens = remove_all
        ? []
        : this.tokens.filter(eachToken => {
            return removeOnly
              ? String(eachToken._id) !== decoded.tokenId
              : removeExcept
                ? String(eachToken._id) === decoded.tokenId
                : false
          })
      await this.save()
      return true
    }
    return false
  }
}

userSchema.methods.removeAuthToken = tokenRemovalMethod(false, true)
userSchema.methods.removeAuthTokensExceptOneToken = tokenRemovalMethod(true)
module.exports = model('Adminuser', userSchema)
