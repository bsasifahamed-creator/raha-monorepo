require('dotenv').config()
const express = require('express')
const app = express()

const { middleware: sanitizeMiddleware } = require('sanitize')
app.use(sanitizeMiddleware)

const cors = require('cors')
app.use(cors())
app.enable('trust proxy')

const formatError = require('./core/utility/errors/formatError')

//setup static directory
const path = require('path')
const publicDirectoryPath = path.join(__dirname, '../public')
app.use(express.static(publicDirectoryPath))

app.use(
  ...[
    express.urlencoded({
      limit: '100mb',
      extended: true,
      parameterLimit: 1000000
    }),
    express.json({
      limit: '100mb',
      extended: true,
      verify: (req, res, buf) => {
        req.rawBody = buf.toString() //for whatsapp webhook middleware
      }
    })
  ]
)

// startup services
const doStartupOps = require('./app/services/startup_services')

//api routes
const masterRouter = require('./routers')
app.use('/api/v1', masterRouter)

// Global error handler
// eslint-disable-next-line no-unused-vars
app.use((error, req, res, _next) => {
  const {
    errorCode,
    message,
    data = null
  } = formatError(error, req.originalUrl)
  return res.status(errorCode).send({ data, message })
})

// 404 handler for undefined routes
// app.use((req, res) => {
//   res.status(404).json({ error: 'Not found' });
// });

const PORT_NO = process.env.PORT || process.env.PORT_NO
const server = app.listen(PORT_NO, async () => {
  await doStartupOps()
  console.log(`Server is up on Port ${PORT_NO}`)
})

process.on('SIGTERM', () => {
  console.log('Closing DB Connections')
  server.close(() => {
    console.log('Server closed')
  })
})

process.on('uncaughtException', function (err) {
  console.error(err.stack)
  process.exit()
})
