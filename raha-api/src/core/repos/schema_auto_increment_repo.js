const BaseDbRepo = require('./base/base_db_repo_class')
const module_model = require('../models/SchemaIncrementInfo')
//Model File

class SchemaAutoIncrementRepo extends BaseDbRepo {
  constructor() {
    super(module_model)
  }

  async getLastIncrementCount(modelName, startFrom = 1) {
    const existingIncrementEntryExists = await this.getSingleValidData({
      modelName: modelName
    })
    if (existingIncrementEntryExists) {
      existingIncrementEntryExists.lastIncrementCount += 1
      await existingIncrementEntryExists.save()
      return existingIncrementEntryExists.lastIncrementCount
    }
    const newEntry = await this.saveData({
      modelName,
      lastIncrementCount: startFrom
    })
    return newEntry.lastIncrementCount
  }
}

module.exports = new SchemaAutoIncrementRepo()
