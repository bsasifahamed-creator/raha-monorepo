const CustomerRepo = require('../../../../../app/repos/CustomerRepo')
const delete_file_local_service = require('../../../../../app/services/general_services/file_ops/delete_file_local_service')

module.exports = async ({ phoneNumber, uploadedImage: doc, originalFileName }) => {
  const dataToSave = await CustomerRepo.findOneData({
    deleted: false,
    phoneNumber: phoneNumber
  })

  if (!Array.isArray(dataToSave.documents)) {
    dataToSave.documents = []
  }

  if (dataToSave.documents.length >= 2) {
    // Delete oldest document
    const oldestDoc = dataToSave.documents.shift()
    const filePath = oldestDoc.path.replace(/^\/+/, '')

    await delete_file_local_service(filePath)
  }

  dataToSave.documents.push({
    path: doc,
    fileName: originalFileName
  })

  await dataToSave.save()

  return {
    addedData: dataToSave.toJSON(),
    message: 'Document uploaded successfully'
  }
}
