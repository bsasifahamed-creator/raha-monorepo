const CustomerRepo = require('../../../../../app/repos/CustomerRepo')
const { CommonErrors } = require('../../../utility/error_messages')
const { isValidObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

module.exports = async ({ id }) => {
  if (!isValidObjectID(id)) {
    throwValidationError(CommonErrors.INVALID_ID_PROVIDED)
  }

  const existingData = await CustomerRepo.getData(
    { _id: id },
    { deleted: 0, __v: 0, active: 0, updatedAt: 0 },
    undefined,
    undefined,
    true
  )

  if (!existingData) {
    throwValidationError(CommonErrors.notFound)
  }

  return {
    success: true,
    data: existingData
  }
}
