//repo

const FileTempRepo = require("../../../repos/FileTempRepo")



module.exports = async ({ uploadedImage }) => {
  const data = { message: '', data: { fileId: '', fileName: '' } }
  if (uploadedImage) {
    const { _id: tempFileID } = await FileTempRepo.saveData({
      fileName: uploadedImage
    })
    if (tempFileID) {
      data.data.fileId = tempFileID
      data.data.fileName = uploadedImage
      return data
    }
  }
}
