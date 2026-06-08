module.exports = {
  getObjValue: (obj, keyName = '') => {
    // keyNames should be separated by dot for nested values
    let value = obj
    const paths = keyName.split('.')
    while (paths.length > 0) {
      const currPath = paths.shift()
      value = value[currPath]
    }
    return value
  },

  compareAndUpdateObject: ({
    objectToUpdate = {},
    incomingDataObject = {},
    keysToUpdate = []
  }) => {
    new Array(...keysToUpdate).forEach((eachKey) => {
      if (incomingDataObject[eachKey] !== undefined) {
        objectToUpdate[eachKey] = incomingDataObject[eachKey]
      }
    })
    return objectToUpdate
  },
  removeKeys: ({ objectToProcess = {}, keysToRemove = [] }) => {
    return keysToRemove.forEach((eachKey) => {
      objectToProcess[eachKey] = undefined
    })
  }
}
