/**
 * Move Folder Service - Moving file from one folder to another
 *
 *
 * @param {String} fileName  - file name
 * @param {String} fromDirectory  - from directory name
 * @param {String} toDirectory  - to directory name
 * @returns - bool
 */
//utility
const path = require('path')
const fsPromises = require('fs').promises
const fs = require('fs')

module.exports = async (
  fileName = '',
  fromDirectory = '',
  toDirectory = ''
) => {
  if (fileName && fromDirectory && toDirectory) {
    //directory  from
    const fromDir = path.resolve(
      '',
      'public',
      'uploads/' + fromDirectory + '/'
    )
    //directory to
    const directoriesToCheck = toDirectory.split("/")
    directoriesToCheck.reduce((destinationPathTillNow, eachDestinationDirectoryPart) => {
      const directoryToCheckExistence = `${destinationPathTillNow}/${eachDestinationDirectoryPart}`
      const pathToCheck = path.resolve('', 'public', 'uploads/' + directoryToCheckExistence + '/')
      const isDirectoryExists = fs.existsSync(pathToCheck)
      if (!isDirectoryExists){
        fs.mkdirSync(pathToCheck)
      }
      return directoryToCheckExistence
    }, '')
    const toDir = path.resolve('', 'public', 'uploads/' + toDirectory + '/') //directory  from
    const stat = await fsPromises.stat(fromDir + '/' + fileName) //getting file stat
    if (stat) {
      fs.renameSync(fromDir + '/' + fileName, toDir + '/' + fileName)
      return `${toDirectory}/${fileName}`
    }
  }
  return ''
}
