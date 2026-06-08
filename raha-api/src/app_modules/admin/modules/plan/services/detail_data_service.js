const PlanRepo = require('../../../../../app/repos/PlanRepo')
const { CommonErrors } = require('../../../utility/error_messages')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

module.exports = async ({ id }) => {
  const existingData = await PlanRepo.getData(
    { _id: id },
    { deleted: 0, __v: 0 },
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
