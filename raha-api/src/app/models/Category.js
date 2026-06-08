const slugify = require('slugify')
const { Types } = require('mongoose')
const { makeModel } = require('../../core/utility/helpers/mongoose_helper')

module.exports = makeModel({
  modelName: 'Category',
  autoIncrementField: 'refNo',
  schemaDefinition: {
    refNo: Number,
    name: {
      type: String,
      required: true,
      trim: true
    },
    slug: {
      type: String,
      unique: true,
      trim: true
    },
    image: {
      type: String
    },
    plans: [
      {
        type: Types.ObjectId,
        ref: 'Plan',
        required: true
      }
    ],
    active: {
      type: Boolean,
      default: true
    }
  },

  transformSchema: schema => {
    schema.pre('save', function (next) {
      if (!this.isModified('name')) return next()
      this.slug = slugify(this.name, { lower: true, strict: true })
      next()
    })

    schema.index({ name: 1 }, { unique: true, partialFilterExpression: { deleted: false } })
    schema.index({ createdAt: -1 })
    schema.index({ slug: 1 })
    return schema
  }
})
