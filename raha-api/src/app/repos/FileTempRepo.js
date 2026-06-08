const BaseDbRepo = require('../../core/repos/base/base_db_repo_class')
const { subDays } = require('../../core/utility/date_utility')
const {
  isValidObjectID
} = require('../../core/utility/helpers/mongoose_helper')
//Model File
const FileTemp = require('../models/FileTemp')

class FileTempRepo extends BaseDbRepo {
  constructor() {
    super(FileTemp)
  }
  async checkTempFileIDsAreValid(fileIDs = []) {
    return fileIDs.reduce((allIdsValid, eachFileId) => {
      return allIdsValid && isValidObjectID(eachFileId)
    }, true)
  }

  async checkTempFileValidity(fileID) {
    return await this.checkTempFileIDsAreValid([fileID])
  }

  async getOldData() {
    return await this.getDataInDescOrder({
      createdAt: { $lte: subDays(new Date(), 2) }
    })
  }

  async removeOld() {
    return await this.deleteData({
      createdAt: { $lte: subDays(new Date(), 2) }
    })
  }
}

module.exports = new FileTempRepo()
