const PartnerRepo = require('../../../../../app/repos/PartnerRepo')
const { CommonErrors } = require('../../../utility/error_messages')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')
const { APPROVAL_STATUS } = require('../../../../../app/utility/constants/approval_constants')

const validate = async ({ id }) => {
  if (id) {
    if (!isValidObjectID(id)) {
      throwValidationError(CommonErrors.INVALID_ID_PROVIDED)
    }
  }
}

module.exports = async params => {
  await validate(params)

  const dataToSave = await PartnerRepo.findOneData({ deleted: false, _id: params.id })
  if (!dataToSave) {
    throwValidationError(CommonErrors.INVALID_ID_PROVIDED)
  }

  dataToSave.status = APPROVAL_STATUS.APPROVED
  dataToSave.active = false

  await dataToSave.save()

  return {
    addedData: dataToSave.toJSON(),
    message: 'Partner approved successfully'
  }
}
