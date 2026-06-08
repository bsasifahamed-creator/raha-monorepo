const fs = require('fs')
const path = require('path')

module.exports = {
  readFile: (absPath, encoding = 'utf-8') => {
    const filePath = path.join(__dirname, '../../../../', absPath)
    return fs.readFileSync(filePath, encoding)
  }
}
