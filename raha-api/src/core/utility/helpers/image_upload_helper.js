var my_exports = {}
const path = require('path')

const INVALID_FILE_MESSAGE = "Invalid File type"
const FILE_SIZE_ERROR_MESSAGE = "File Size exceeded"
const FILE_UPLOAD_FAILLED = "File Size exceeded"

const file_utility = require('../file_utility')
const publicDirectoryPath = path.join(__dirname, '../../../../public')

const validate_file = (imageUpload) => {
    var success = false
    var message = ""
    var fileName = "";
    const image_allowed = ["image/jpeg", "image/png", "image/jpg", "image/gif"]
    const image_size_limit = 500000
    try {
        const image_extension = file_utility.get_file_extension(imageUpload.mimetype)
        if (image_allowed.indexOf(imageUpload.mimetype) >= 0) {
            success = true
            fileName = Math.random().toString(36).substring(9) + "." + image_extension;
        }
        else {
            message = INVALID_FILE_MESSAGE
        }
    }
    catch (e) { }
    return { success, message, fileName }
}


const moveFile = async (imageUpload, filePath, fileName) => {
    try {
        await imageUpload.mv(publicDirectoryPath + '/uploads/' + filePath + "/" + fileName, function (err) {
            if (err) {
                return false
            }
            return true
        })
    }
    catch (e) { }
}


my_exports.uploadSingle = async (imageUpload, filePath) => {
    var data = validate_file(imageUpload)
    var returnVal = false;
    try {
        if (data.success) {
            await moveFile(imageUpload, filePath, data.fileName)
            return data
        }
    }
    catch (e) { }
    return data
}



module.exports = my_exports