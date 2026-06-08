const { createLogger, transports, format } = require('winston')
const { combine, timestamp, json } = format

const loggerHandle = createLogger({
  level: 'info',
  format: combine(timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), json()),
  transports: [
    new transports.File({
      filename: 'logs/error.log',
      format: format.simple(),
      level: 'error'
    }),
    new transports.File({
      filename: 'logs/info.log',
      format: format.simple(),
      level: 'info'
    })
  ]
})

if (process.env.NODE_ENV === 'development') {
  loggerHandle.add(
    new transports.Console({
      level: 'error',
      format: format.prettyPrint({
        colorize: true
      })
    })
  )
}

const genericLogHandler = (logLevel) => (message) => loggerHandle.log(logLevel, message)

module.exports = {
  logError: genericLogHandler('error'),
  logInfo: genericLogHandler('info')
}
