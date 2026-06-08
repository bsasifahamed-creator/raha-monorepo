const {
  throwValidationError
} = require('../../../../../core/utility/errors/custom_error')
const { CommonErrors } = require('../../../utility/error_messages')
const ModuleRepo = require('../../../../../app/repos/ConfigRepo')

// gets details

module.exports = async ({ id }) => {
  const res = { success: false, message: '', data: { data: null } }
  const existingData = await ModuleRepo.getData(
    {},
    { __v: 0 },
    undefined,
    undefined,
    true
  )

  if (existingData) {
    res.success = true
    res.data.data = {
      ...existingData
    }
    return res
  }
  throwValidationError(CommonErrors.notFound)
}
