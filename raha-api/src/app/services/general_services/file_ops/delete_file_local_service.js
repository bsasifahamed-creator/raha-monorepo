//utility
const path = require('path')
const fs = require('fs')
/**
 * Remove File from Directory
 * @param {String} fileName
 * @param {String} directory
 */

module.exports = async (fileNameWithPath) => {
  const resolvedDirectory = path.resolve(`public/uploads/${fileNameWithPath}`)
  const isFileExists = fs.existsSync(resolvedDirectory) //getting file stat
  if (isFileExists) {
    //remove file
    return await new Promise((resolve) => {
      fs.unlink(resolvedDirectory, (err) => {
        if (err) {
          resolve(false)
        }
        resolve(true)
      })
    })
  }
  return false
}
