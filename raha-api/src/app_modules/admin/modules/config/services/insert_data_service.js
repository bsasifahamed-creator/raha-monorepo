const {
  throwValidationError
} = require('../../../../../core/utility/errors/custom_error')
const {
  compareAndUpdateObject
} = require('../../../../../core/utility/obj_utility')
const ConfigRepo = require('../../../../../app/repos/ConfigRepo')
const configCacheManager = require('../../../../../app/services/config/config_cache_manager')
const {
  isValidObjectID
} = require('../../../../../core/utility/helpers/mongoose_helper')

const validate = async params => {
  const validationResponse = { message: '' }

  return {
    success: !validationResponse.message,
    message: validationResponse.message
  }
}

// inserts data

/**
 * @param {object} params
 * */
module.exports = async params => {
  const validationResponse = await validate(params)
  if (validationResponse.success) {
    const data = { data: { addedData: null }, message: '' }

    const alreadyExistingData = await ConfigRepo.findOneData()

    const dataToSave = alreadyExistingData ?? ConfigRepo.createNew()
    compareAndUpdateObject({
      objectToUpdate: dataToSave,
      keysToUpdate: [],
      incomingDataObject: {}
    })

    await dataToSave.save()

    await configCacheManager.forceRefresh()

    data.data.addedData = dataToSave.toJSON()
    return data
  }
  throwValidationError(validationResponse.message)
}
