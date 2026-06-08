const xlsx = require('xlsx-color')

const parseExcel = file => {
  const workbook = xlsx.readFile(file.path)
  const sheetName = workbook.SheetNames[0]
  const jsonData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName])
  return jsonData
}

const parseFile = async file => {
  const fileType = file.mimetype
  if (
    fileType === 'application/vnd.ms-excel' ||
    fileType ===
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  ) {
    return parseExcel(file)
  } else {
    throw new Error('Unsupported file format')
  }
}

module.exports = { parseFile }
