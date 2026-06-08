const { Schema, model } = require('mongoose')

const autoIncrementSchema = new Schema({
  modelName: {
    type: String,
    required: true
  },
  lastIncrementCount: {
    type: Number,
    default: 1
  }
})

module.exports = model('SchemaAutoIncrement', autoIncrementSchema)
