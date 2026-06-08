const import_excel_core_service = require('./import_excel_core_service')
require('dotenv').config()

/**
 * Import Items Service
 *
 *
 *
 *
 */
module.exports = async (body = {}, file = {}) => {
  var response = { success: false, message: '', data: {} }
  let excelData = []
  try {
    console.log('body :>> ', body)
    let res = await import_excel_core_service(file)
    if (res.success) {
      let store = body.store

      excelData = res.data
      response.success = true
      response.data = excelData
    } else {
      response.message = res.message
    }
  } catch (_) {
    response.message = 'Save Failed'
  }
  return response
}
