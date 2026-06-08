const CustomerRepo = require('../../../../../app/repos/CustomerRepo')
const { CommonErrors } = require('../../../../admin/utility/error_messages')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

module.exports = async ({ id }) => {
  const existingData = await CustomerRepo.getData(
    { _id: id },
    {},
    // { activePlan: 1, fullName: 1 },
    undefined,
    undefined,
    false
  )

  if (!existingData) {
    throwValidationError(CommonErrors.notFound)
  }

  return {
    success: true,
    data: existingData.toJSON()
  }
}
