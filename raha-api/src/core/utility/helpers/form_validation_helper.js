const email_validator = require('email-validator')

module.exports = {
  validateString: val => val && val !== '',
  validateNumber: val => val && !isNaN(val),
  validatePhone: (val = '') => val && val.length >= 9 && val.length <= 13,
  validateEmail: (val = '') => email_validator.validate(val),
  validateBoolean: val => {
    if (typeof val === 'boolean') return val
    const boolValuesRegex = /true|false|1|0|on|off/
    if (val === undefined || val === null) return false
    if (boolValuesRegex.test(val.toString().toLowerCase())) {
      return true
    }
    return false
  },
  validateUPIId: (upiId = '') => {
    if (typeof upiId !== 'string' || !upiId.trim()) {
      return false
    }

    const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9_-]+$/

    if (!upiRegex.test(upiId)) {
      return false
    }

    const [username, bankCode] = upiId.split('@')

    if (username.length < 3 || username.length > 30) {
      return false
    }
    if (bankCode.length < 3 || bankCode.length > 20) {
      return false
    }

    return true
  }
}
