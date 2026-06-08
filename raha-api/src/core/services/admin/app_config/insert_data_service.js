const module_repo = require('../../../repos/appconfig_repo')
const ModuleRepo = new module_repo()

const validate = async (id, site_key, site_value) => {
  let success = false
  let message = ''

  if (!site_key && site_key == '') {
    message = 'Fill Site key'
    return { success, message }
  }
  if (!site_value && site_value == '') {
    message = 'Fill Site value'
    return { success, message }
  }
  if (id && id != '') {
    if (!(await ModuleRepo.getDataById(id))) {
      message = 'Row not found'
      return { success, message }
    }
  }
  success = true

  return { success, message }
}

module.exports = async ({
  site_key,
  site_value,
  primary_config = false,
  id = ''
}) => {
  let data = { success: false, message: '', row: {} }

  data = await validate(id, site_key, site_value)
  if (data.success) {
    data.success = false
    let row_id = await ModuleRepo.saveData(
      { site_key, site_value, primary_config },
      id ?? ''
    )
    data.row = await ModuleRepo.getDataById(row_id)
    data.success = true
  }

  return data
}
