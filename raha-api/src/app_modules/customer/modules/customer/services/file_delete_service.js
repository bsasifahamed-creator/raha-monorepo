const CustomerRepo = require('../../../../../app/repos/CustomerRepo')
const delete_file_local_service = require('../../../../../app/services/general_services/file_ops/delete_file_local_service')

module.exports = async ({ phoneNumber, index }) => {
  const dataToSave = await CustomerRepo.findOneData({
    deleted: false,
    phoneNumber
  })

  const filePath = dataToSave.documents[index].path.replace(/^\/+/, '')

  await delete_file_local_service(filePath)
  dataToSave.documents.splice(index, 1)

  await dataToSave.save()

  return {
    success: true,
    message: 'Document deleted successfully'
  }
}
