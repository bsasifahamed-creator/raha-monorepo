const cron = require('node-cron')
const FileTempRepo = require('../../repos/FileTempRepo')
const delete_files_service = require('../general_services/file_ops/delete_files_service')

cron.schedule('0 0 * * *', async function () {
  const allTempFiles = await FileTempRepo.getAllData()
  if (allTempFiles.length > 0) {
    const allFileNames = allTempFiles.map(eachTemp => {
      return eachTemp.fileName
    })
    await delete_files_service(allFileNames)
    await FileTempRepo.deleteData()
    return true
  }
  return false
})
