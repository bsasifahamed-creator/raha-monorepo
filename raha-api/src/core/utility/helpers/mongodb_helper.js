const { convertDateToNativeDate } = require('../date_utility')

/**
 * Create a lookup stage for MongoDB aggregation
 * @param {string} from - Collection to join
 * @param {string} localField - Field from current collection
 * @param {string} foreignField - Field from collection to join (default: '_id')
 * @param {string} as - Output array field (default: same as localField)
 */
const createLookupStage = ({
  from,
  localField,
  foreignField = '_id',
  as = localField,
  pipeline = []
}) => {
  return {
    $lookup: {
      from,
      localField,
      foreignField,
      as,
      pipeline
    }
  }
}

/**
 * Create an unwind stage with preservation of null/empty values
 * @param {string} path - Field path to unwind
 * @param {boolean} preserveEmpty - Keep documents that don't have the field
 */
const createUnwindStage = (path, preserveEmpty = true) => {
  return {
    $unwind: {
      path: `$${path}`,
      preserveNullAndEmptyArrays: preserveEmpty
    }
  }
}

/**
 * Create a lookup and unwind stage
 * @param {string} from - Collection to join
 * @param {string} localField - Field from current collection
 * @param {string} foreignField - Field from collection to join (default: '_id')
 * @param {string} as - Output array field (default: same as localField)
 */
const createLookupAndUnwindStage = ({
  from,
  localField,
  foreignField = '_id',
  as = localField,
  pipeline = [],
}) => {
  return [
    createLookupStage({ from, localField, foreignField, as, pipeline }),
    createUnwindStage(as)
  ]
}

/**
 * Build a date range query
 * @param {Date} startDate - Start date
 * @param {Date} endDate - End date
 * @param {string} fieldName - Field name to query on
 */
const buildDateRangeQuery = (startDate, endDate, fieldName = 'createdAt') => {
  if (!startDate && !endDate) return {}

  const dateQuery = {}
  if (startDate) dateQuery.$gte = convertDateToNativeDate(startDate)
  if (endDate) dateQuery.$lte = convertDateToNativeDate(endDate, true)

  return { [fieldName]: dateQuery }
}

/**
 * Build a search query for text fields
 * @param {string} searchText - Text to search for
 * @param {string[]} fields - Fields to search in
 * @param {boolean} caseSensitive - Whether search should be case sensitive
 */
const buildTextSearchQuery = (searchText, fields, caseSensitive = false) => {
  if (!searchText?.trim() || !fields?.length) return null

  const isTextSearchSupported = fields.includes('$text') // Check if $text index is available

  if (isTextSearchSupported) {
    return {
      $text: {
        $search: searchText,
        $caseSensitive: caseSensitive,
        $diacriticSensitive: false
      }
    }
  }

  const options = caseSensitive ? '' : 'i'
  return {
    $or: fields.map(field => ({
      [field]: { $regex: searchText, $options: options }
    }))
  }
}

module.exports = {
  createLookupStage,
  createUnwindStage,
  buildDateRangeQuery,
  buildTextSearchQuery,
  createLookupAndUnwindStage
}
