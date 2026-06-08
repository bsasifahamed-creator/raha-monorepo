const { isNumber } = require('lodash')

module.exports = {
  isPositiveNumber: (numberToCheck) => numberToCheck && isNumber(numberToCheck) && numberToCheck > 0,
  convertToDecimalNumber: (numberToCheck, decimalPlaces = 2) => Math.round(numberToCheck * Math.pow(10, decimalPlaces)) / Math.pow(10, decimalPlaces)
}
