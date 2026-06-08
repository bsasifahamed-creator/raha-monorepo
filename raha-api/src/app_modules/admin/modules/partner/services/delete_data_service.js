const PartnerRepo = require('../../../../../app/repos/PartnerRepo')
const { CommonErrors } = require('../../../utility/error_messages')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')
const { APPROVAL_STATUS } = require('../../../../../app/utility/constants/approval_constants')

const validate = id => {
  const validationResponse = { message: '' }

  if (id) {
    if (!isValidObjectID(id)) {
      validationResponse.message = CommonErrors.INVALID_ID_PROVIDED
    }
  }

  return {
    success: !validationResponse.message,
    message: validationResponse.message
  }
}

module.exports = async ({ id }) => {
  const validationResponse = validate(id)
  if (!validationResponse.success) {
    throwValidationError(validationResponse.message)
  }

  const updated = await PartnerRepo.updateOne(
    { _id: id, deleted: false },
    { status: APPROVAL_STATUS.REJECTED }
  )

  if (!updated) {
    throwValidationError(CommonErrors.INVALID_ID_PROVIDED)
  }

  const deletedData = await PartnerRepo.softDeleteById(id)
  if (!deletedData) {
    throwValidationError(CommonErrors.INVALID_ID_PROVIDED)
  }

  return {
    success: true,
    message: 'Partner deleted successfully'
  }
}
