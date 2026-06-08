const { set, connect, disconnect } = require("mongoose")
const { throwError } = require("../core/utility/errors/custom_error")
module.exports = {
  connectDB: () => {
    try {
      set("strictQuery", true)
      // set('debug', true)
      return connect(process.env.MONGODB_URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true
      })
    } catch (e) {
      throwError("Error occured in db connection attempt")
    }
  },
  disconnectDB: () => {
    disconnect()
  }
}
