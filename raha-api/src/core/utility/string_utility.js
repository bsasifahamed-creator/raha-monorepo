const sanitizeHtml = require('sanitize-html')

const generate_random_string = (length = 32) => {
  let result = ''
  const characters =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length))
  }
  return result
}

const generate_random_number_string = (length = 32) => {
  let result = ''
  const characters = '0123456789'
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length))
  }
  return result
}

// Generate random alphabetic code
const generate_random_alphabet_string = (
  length = 3,
  isNonRepeating = false
) => {
  if (isNonRepeating) {
    return generate_non_repeating_random_alphabet_string(length)
  }

  let result = ''
  const characters = 'abcdefghijklmnopqrstuvwxyz'
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length))
  }
  return result
}

const generate_non_repeating_random_alphabet_string = (length = 10) => {
  if (length > 26) {
    throw new Error(
      'Length cannot be greater than 26 (total number of alphabets)'
    )
  }
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
  let result = ''
  while (result.length < length) {
    const randomIndex = Math.floor(Math.random() * characters.length)
    result += characters.splice(randomIndex, 1)
  }
  return result
}

const capitalizeFirstLetter = string => {
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase()
}

const generateTitleCaseString = string => {
  return string
    .split(' ')
    .map(word => capitalizeFirstLetter(word))
    .join(' ')
}

function generate_alphabet_string_short(string, targetLength = 3) {
  if (!string || typeof string !== 'string') {
    return 'A'.repeat(targetLength)
  }
  const cleanName = string
    .trim()
    .toUpperCase()
    .replace(/[^A-Z\s]/g, '') // Remove non-alphabet characters except spaces
  const nameParts = cleanName.split(/\s+/).filter(Boolean)
  let result = nameParts.map(part => part.charAt(0)).join('')
  if (result.length < targetLength) {
    const remainingLength = targetLength - result.length
    const randomChars = Array.from(
      { length: remainingLength },
      () => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 26)]
    ).join('')
    result += randomChars
  } else if (result.length > targetLength) {
    result = result.slice(0, targetLength)
  }
  return result
}

const getPhoneNumberAndCountryCode = phoneNumber => {
  if (phoneNumber) {
    phoneNumber = getFormattedWhatsAppNumber(phoneNumber)
    const countryCode = phoneNumber.slice(0, 2)
    const phoneNumberWithoutCountryCode = phoneNumber.slice(2)
    return [countryCode, phoneNumberWithoutCountryCode]
  }
  return ['', '']
}

const getFormattedFromWhatsAppNumber = phoneNumber => {
  const [countryCode, phoneNumberWithoutCountryCode] =
    getPhoneNumberAndCountryCode(phoneNumber)
  return `+${countryCode} ${phoneNumberWithoutCountryCode}`
}

const getFormattedWhatsAppNumber = phoneNumber => {
  return phoneNumber.replace(/\s|\+/g, '')
}

const generateFlowToken = userId => {
  return userId
  // return `${userId}_${generate_random_number_string(6)}`
}

const getUserIdFromFlowToken = flowToken => {
  return flowToken.split('_')[0]
}


const sanitizeHTML = (str) => {
  if (!str || typeof str !== 'string') return str
  return sanitizeHtml(str, {
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      '*': ['style', 'class']
    }
  }).trim()
}

module.exports = {
  sanitizeHTML,
  generate_random_string,
  generate_random_number_string,
  generate_random_alphabet_string,
  generate_alphabet_string_short,
  capitalizeFirstLetter,
  generateTitleCaseString,
  getPhoneNumberAndCountryCode,
  getFormattedWhatsAppNumber,
  getFormattedFromWhatsAppNumber,
  generateFlowToken,
  getUserIdFromFlowToken
}
