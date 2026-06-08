const PlanRepo = require('../../../../../app/repos/PlanRepo')
const { CommonErrors } = require('../../../../admin/utility/error_messages')
const { throwValidationError } = require('../../../../../core/utility/errors/custom_error')
const { convertToObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')

module.exports = async ({ tier, planId }) => {
  const matchQuery = {}

  if (tier) {
    matchQuery.tier = tier
  }

  if (planId) {
    matchQuery._id = convertToObjectID(planId)
  }

  const existingData = await PlanRepo.getData(
    matchQuery,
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
