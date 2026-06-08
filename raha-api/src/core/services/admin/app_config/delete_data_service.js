const module_repo = require('../../../repos/appconfig_repo')
const ModuleRepo = new module_repo()

module.exports = async ({ id }) => {
  let data = { success: false, message: '' }
  if (await ModuleRepo.getDataById(id)) {
    await ModuleRepo.deleteRow(id)
    data.success = true
  } else {
    data.message = 'Row not found'
  }
  return data
}
