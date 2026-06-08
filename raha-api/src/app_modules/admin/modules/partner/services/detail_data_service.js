const PartnerRepo = require('../../../../../app/repos/PartnerRepo')
const { CommonErrors } = require('../../../utility/error_messages')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')

module.exports = async ({ id }) => {
  const existingData = await PartnerRepo.getData(
    { _id: id },
    {
      deleted: 0,
      updatedAt: 0,
      __v: 0
    },
    undefined,
    [
      { path: 'plans', select: 'name' },
      { path: 'categories', select: 'name' }
    ],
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
