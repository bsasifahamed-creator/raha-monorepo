const mongoose = require("mongoose")
const SchemaAutoIncrementRepo = require("../../repos/schema_auto_increment_repo")

const makeModel = ({
  modelName = null,
  schemaDefinition,
  needTimeStamps = true,
  transformSchema = (schema) => schema,
  autoIncrementField,
  autoIncrementStartFrom = 1,
  softDeleteEnabled = true,
  activeFlag = true
}) => {
  if (modelName) {
    const preSchemaFieldsToAdd = {}
    const schemaTransformer = (schema) => {
      if (autoIncrementField) {
        schema.pre("save", async function (next) {
          if (this.isNew) {
            this[autoIncrementField] =
              await SchemaAutoIncrementRepo.getLastIncrementCount(modelName, autoIncrementStartFrom)
          }
          next()
        })
      }
/*       schema.schema.method("toJSON", function () {
        const { __v, deleted, updatedAt, ...object } = this.toObject()
        return object
      }) */
      return transformSchema(schema)
    }
    if (softDeleteEnabled) {
      preSchemaFieldsToAdd.deleted = {
        type: Boolean,
        default: false,
        index: true
      }
    }

    if (activeFlag) {
      preSchemaFieldsToAdd.active = {
        type: Boolean,
        default: true,
        index: true
      }
    }

    if(autoIncrementField){
      preSchemaFieldsToAdd[autoIncrementField] = Number
    }

    const modelSchema = new mongoose.Schema(
      {
        ...preSchemaFieldsToAdd,
        ...schemaDefinition
      },
      {
        timestamps: needTimeStamps,
        toJSON: {
          transform(doc, ret) {
            delete ret.__v
            delete ret.deleted
            delete ret.updatedAt
            return ret
          }
        }
      }
    )

    const finalSchema = schemaTransformer(modelSchema)
    return mongoose.model(modelName, finalSchema)
  } else {
    throw Error("Give Model Name")
  }
}

const makeDifferentModels = (activeFlag, softDeleteEnabled) => {
  return ({
    modelName = null,
    schemaDefinition,
    needTimeStamps = true,
    transformSchema = (schema) => schema,
    autoIncrementField = null
  }) =>
    makeModel({
      modelName,
      schemaDefinition,
      needTimeStamps,
      transformSchema,
      autoIncrementField,
      activeFlag,
      softDeleteEnabled
    })
}

module.exports = {
  makeModel,
  makeModelWithoutSoftDeleteAndActive: makeDifferentModels(false, false),
  convertToObjectID: (stringToConvert = null) =>
    stringToConvert ? new mongoose.Types.ObjectId(stringToConvert) : undefined,
  isValidObjectID: (stringToCheck = null) =>
    stringToCheck && mongoose.isValidObjectId(stringToCheck)
}
