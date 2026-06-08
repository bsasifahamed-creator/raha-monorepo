// executes tasks required prior to server startup
const { connectDB } = require('../../../config/mongoose_connector')
const { logError } = require('../../../core/utility/log_utility')
const init_hbs_partials = require('./init_hbs_module')
const setup_dummy_admin_user = require('./setup_dummy_admin_user')
const setup_permission_modules = require('./setup_permission_modules')
const { setupAdminGroups, setupNonAdminGroups } = require('./setup_usergroups')
const setup_plans = require('./setup_plans')

module.exports = async () => {
  console.log('Beginning Startup Operations')
  const successful = await connectDB()
  if (!successful) {
    logError('DB Connection Errored. Aborting Server')
    process.exit()
  }
  await setupAdminGroups()
  // await setupNonAdminGroups()
  await setup_permission_modules()
  await setup_dummy_admin_user()
  await setup_plans()
  require('./start_cron_jobs')
  init_hbs_partials()

  console.log('Startup Operations Completed')
}
