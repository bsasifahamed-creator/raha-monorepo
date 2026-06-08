const lodash = require('lodash')
module.exports = {
    cloneDeep: (arrayToCheck = []) => lodash.cloneDeep(arrayToCheck),
    isEmpty: (objectToCheck = {}) => lodash.isEmpty(objectToCheck)
}