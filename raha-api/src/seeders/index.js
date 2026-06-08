require("dotenv").config()

const { connectDB, disconnectDB } = require("../config/mongoose_connector")
const { logError } = require("../core/utility/log_utility")

const seedDatabase = async () => {
  const dbConnectionSuccess = await connectDB()
  if (!dbConnectionSuccess) {
    logError("DB Connection Errored. Aborting Server")
    process.exit()
  }
}

seedDatabase()
  .then(() => {
    console.log("Database seeded!")
    disconnectDB()
    process.exit()
  })
  .catch((e) => console.log("err", e))
