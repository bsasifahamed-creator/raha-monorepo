const XLSX = require('xlsx-color')

// Styling configuration
const STYLES = {
  header: {
    fill: { fgColor: { rgb: '5262A9' } },
    font: { color: { rgb: 'FFFFFF' } },
    border: {
      top: { style: 'thin', color: { rgb: 'D3D3D3' } },
      left: { style: 'thin', color: { rgb: 'D3D3D3' } },
      bottom: { style: 'thin', color: { rgb: 'D3D3D3' } },
      right: { style: 'thin', color: { rgb: 'D3D3D3' } }
    }
  },
  row: {
    colors: ['F0F0F0', 'FFFFFF'],
    border: {
      top: { style: 'thin', color: { rgb: 'D3D3D3' } },
      left: { style: 'thin', color: { rgb: 'D3D3D3' } },
      bottom: { style: 'thin', color: { rgb: 'D3D3D3' } },
      right: { style: 'thin', color: { rgb: 'D3D3D3' } }
    }
  }
}

// Style the header row
const styleHeaders = (worksheet, headerCount) => {
  for (let i = 0; i < headerCount; i++) {
    const cell = XLSX.utils.encode_cell({ r: 0, c: i })
    worksheet[cell].s = STYLES.header
  }
}

// Style a data row
const styleRow = (worksheet, rowIndex, columnCount, color) => {
  for (let i = 0; i < columnCount; i++) {
    const cell = XLSX.utils.encode_cell({ r: rowIndex, c: i })
    if (worksheet[cell]) {
      worksheet[cell].s = {
        fill: { fgColor: { rgb: color } },
        border: STYLES.row.border
      }
    }
  }
}

// Calculate column widths based on content
const getColumnWidths = data => {
  return data[0].map((_, colIndex) => ({
    width: Math.max(...data.map(row => String(row[colIndex] ?? '').length)) + 2
  }))
}

// Main function to generate Excel file
const generateExcel = (excelData, headerRows = 1) => {
  // Create worksheet
  const worksheet = XLSX.utils.aoa_to_sheet(excelData)

  //   Style headers
  for (let i = 0; i < headerRows; i++) {
    styleHeaders(worksheet, excelData[i].length)
  }

  // Style data rows with alternating colors
  for (let rowIndex = 1; rowIndex < excelData.length; rowIndex++) {
    const color = STYLES.row.colors[rowIndex % 2]
    styleRow(worksheet, rowIndex, excelData[0].length, color)
  }

  // Set column widths
  worksheet['!cols'] = getColumnWidths(excelData)

  // Create workbook and add worksheet
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Withdrawals')

  // Generate buffer
  const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' })
  return buffer
}

module.exports = { generateExcel }
