const crypto = require('crypto')
const bcrypt = require('bcryptjs')

//generating tokken
const generate_tokken = (length = 0) => {
  return (0, crypto.randomBytes)(64).toString('hex')
}

//make tokken hash
const encode_data = async (secretKey, csrfTokken) => {
  return await bcrypt.hash(`${csrfTokken}${secretKey}`, 8)
}

//verify tokken with hash
const verify_data = async (secretKey, tokken, hashData) => {
  return await bcrypt.compare(`${tokken}${secretKey}`, hashData)
}

// Generate OTP
const generateOTP = (length = 5) => {
  const max = 10 ** length
  return crypto.randomInt(0, max).toString().padStart(length, '0')
}

module.exports = {
  generate_tokken,
  encode_data,
  verify_data,
  generateOTP
}
