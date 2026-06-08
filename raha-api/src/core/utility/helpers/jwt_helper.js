const jwt = require("jsonwebtoken")
const { APP_ENCRYPT_KEY } = require("../constants/app_constants")
module.exports = {
  signPayload: (payload) => jwt.sign(payload, APP_ENCRYPT_KEY),
  verifyToken: (token) => jwt.verify(token, APP_ENCRYPT_KEY)
}
