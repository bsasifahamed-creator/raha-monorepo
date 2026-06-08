//repo
const FileTempRepo = require('../../../repos/FileTempRepo')

//constants
const {
  FC_TEMP_FOLDER_NAME
} = require('../../../utility/constants/file_constants')

//services
const { throwError } = require('../../../../core/utility/errors/custom_error')
const move_folder_service = require('./move_folder_service')

/**
 * Process Temp File by row id and @returns filename
 */

const invalidTempFile = 'Invalid file id'

module.exports = async ({ row_id = '', move_folder = '' }) => {
  const row = await FileTempRepo.get_row(row_id) //get temp file row
  if (row) {
    // move file to folder
    const movedFilePath = await move_folder_service(
      row.fileName,
      FC_TEMP_FOLDER_NAME,
      move_folder
    )
    if (movedFilePath) {
      await FileTempRepo.deleteRow(row_id) // delete temp row
      return movedFilePath
    }
  }
  throwError(invalidTempFile)
}
