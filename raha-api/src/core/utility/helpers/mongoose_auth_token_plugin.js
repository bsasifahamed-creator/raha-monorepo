const { Schema } = require('mongoose')
const { signPayload, verifyToken } = require('./jwt_helper')
const { generate_random_string } = require('../string_utility')
const { compareHashes, hashPassword } = require('./bcrypt_helper')
const { getDateMonthsAfter, isFuture } = require('../date_utility')
const {
  MC_MAX_ALLOWED_LOGGED_IN_DEVICES_SIMULTANEOUSLY
} = require('../../../app_modules/admin/utility/module_constants')

const TokenSchema = new Schema(
  {
    token: { type: String, required: true },
    expiryTime: { type: Date, required: true, default: () => Date.now() },
    lastLoggedIn: { type: Date, default: () => Date.now() }
  },
  { timestamps: true }
)

module.exports = function tokenPlugin(schema) {
  // add token field if not already defined
  if (!schema.paths.tokens) {
    schema.add({
      tokens: {
        type: [TokenSchema],
        default: [],
        select: false
      }
    })
  }

  // Hide tokens on JSON
  schema.methods.toJSON = function () {
    const obj = this.toObject()
    delete obj.tokens
    delete obj.__v
    return obj
  }

  // Generate Access Token
  schema.methods.generateAuthToken = async function (role = 'customer', single_auth = false) {
    const generatedToken = generate_random_string(256)

    this.tokens = this.tokens || []

    const hashedToken = await hashPassword(generatedToken)

    const newToken = this.tokens.create({
      token: hashedToken,
      expiryTime: getDateMonthsAfter(6),
      lastLoggedIn: new Date()
    })

    if (!single_auth) {
      const existingTokens = this.tokens
        .sort((a, b) => b.lastLoggedIn - a.lastLoggedIn)
        .slice(0, MC_MAX_ALLOWED_LOGGED_IN_DEVICES_SIMULTANEOUSLY - 1)

      this.tokens = [newToken, ...existingTokens]
    } else {
      this.tokens = [newToken]
    }

    await this.save()

    return signPayload({
      _id: this._id,
      token: generatedToken,
      tokenId: newToken._id,
      role
    })
  }

  // Check Access Token
  schema.statics.checkAuthProfileToken = async function (token, role) {
    const checkResponse = { success: false, expired: false, user: null }

    const decoded = verifyToken(token)
    if (!decoded) return checkResponse

    if (decoded.role !== role) return checkResponse

    const user = await this.findOne({ _id: decoded._id, active: true }).select('+tokens')
    if (!user) return checkResponse

    const tokenEntry = user.tokens.find(eachToken => String(eachToken._id) == decoded.tokenId)
    if (!tokenEntry) return checkResponse

    const match = await compareHashes(decoded.token, tokenEntry.token)
    if (!match) return checkResponse

    if (!isFuture(tokenEntry.expiryTime)) {
      checkResponse.expired = true
      return checkResponse
    }

    tokenEntry.expiryTime = getDateMonthsAfter(6)
    await user.save()

    checkResponse.success = true
    checkResponse.user = user
    return checkResponse
  }

  // Remove Access Token
  schema.methods.removeAuthToken = async function (token = null, remove_all = false) {
    const decoded = verifyToken(token)

    if (!this?.tokens?.length) {
      return false
    }

    if (remove_all) {
      this.tokens = []
    } else {
      this.tokens = this.tokens.filter(t => String(t._id) !== decoded.tokenId)
    }

    await this.save()
    return true
  }
}
