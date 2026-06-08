const { throwError } = require('../../utility/errors/custom_error')
class BaseDbRepo {
  #module_model
  constructor(module_model) {
    this.#module_model = module_model
  }

  /**
   * @param id of document to be deleted (soft delete)
   * @param afterDeleteCallback this callback will receive document after deletion operation
   */

  async softDelete(id, afterDeleteCallback = async () => {}) {
    const deletedDocument = await this.#module_model.findOneAndUpdate(
      {
        _id: id
      },
      { active: false, deleted: true },
      { new: true }
    )
    return await afterDeleteCallback(deletedDocument)
  }

  // async getLastIncrementForModel(){
  //   return await get_latest_increment_key(this.#module_model.modelName)
  // }

  async getSingleValidData(
    params = {},
    projection_query = {},
    sort_query = { _id: -1 },
    populate_query = [],
    leanDocument = false
  ) {
    const additionalParams = { deleted: false, active: true }
    const findOneQuery = this.#module_model
      .findOne({ ...params, ...additionalParams }, projection_query)
      .populate(populate_query)
      .sort(sort_query)
    return leanDocument ? await findOneQuery.lean() : await findOneQuery
  }

  async getValidData(
    params = {},
    projection_query = {},
    sort_query = { _id: -1 },
    populate_query = [],
    limit = Number.MAX_SAFE_INTEGER,
    skip = 0,
    leanDocuments = false
  ) {
    const additionalParams = { deleted: false, active: true }
    const findQuery = this.#module_model
      .find({ ...params, ...additionalParams }, projection_query)
      .populate(populate_query)
      .sort(sort_query)
      .limit(limit)
      .skip(skip)
    return leanDocuments ? await findQuery.lean() : await findQuery
  }

  async getAllData(
    params = {},
    projection_query = {},
    sort_query = { _id: -1 },
    populate_query = [],
    limit = Number.MAX_SAFE_INTEGER,
    skip = 0,
    leanDocuments = false
  ) {
    const findQuery = this.#module_model
      .find(params, projection_query)
      .populate(populate_query)
      .sort(sort_query)
      .limit(limit)
      .skip(skip)
    return leanDocuments ? await findQuery.lean() : await findQuery
  }

  async getData(
    params = {},
    projection_query = {},
    sort_query = { _id: -1 },
    populate_query = [],
    leanDocument = false
  ) {
    const additionalParams = { deleted: false }
    const findOneQuery = this.#module_model
      .findOne({ ...params, ...additionalParams }, projection_query)
      .populate(populate_query)
      .sort(sort_query)
    return leanDocument ? await findOneQuery.lean() : await findOneQuery
  }

  async getLeanData(
    params = {},
    projection_query = {},
    sort_query = {},
    populate_query = []
  ) {
    return await this.getData(
      params,
      projection_query,
      sort_query,
      populate_query,
      true
    )
  }

  async getDataInDescOrder(params = {}) {
    return await this.#module_model.find(params).sort({ _id: -1 }).lean()
  }

  async getDataById(id = '') {
    const foundDocument = await this.#module_model.findById(id)
    return foundDocument
  }

  async saveData(data = {}, id = '') {
    const row = id
      ? await this.#module_model.findById(id)
      : new this.#module_model(data)
    if (id && !row) {
      throwError('Invalid ID Provided')
    }
    if (row && id) {
      for (const key in data) {
        if (key in row) {
          row[key] = data[key]
        }
      }
    }
    return await row.save()
  }

  async aggregateData(aggregatePipeline = [], overRidePipeline = false, options) {
    const pipeline = overRidePipeline
      ? aggregatePipeline
      : [
          { $match: { deleted: false } },
          { $sort: { _id: -1 } },
          ...aggregatePipeline
        ]
    return await this.#module_model.aggregate(pipeline, options)
  }

  async get_row(id = '') {
    return await this.#module_model.findById(id)
  }

  async saveBulkData(data = []) {
    return await this.#module_model.insertMany(data)
  }

  async deleteRow(id = '') {
    return await this.#module_model.findByIdAndDelete(id)
  }

  async deleteData(params) {
    return await this.#module_model.deleteMany(params)
  }

  async getDocumentsCount(params = {}, options) {
    return (await this.#module_model.countDocuments(params, options)) || 0
  }

  async getValidDocumentsCount(params = {}) {
    return await this.#module_model.countDocuments({
      ...params,
      active: true,
      deleted: false
    })
  }

  async updateMany(condition = {}, data = {}) {
    return await this.#module_model.updateMany(condition, data)
  }

  async getDetailedData(
    params = {},
    limit = 0,
    skip = 0,
    order_by = { _id: -1 }
  ) {
    const query = this.#module_model.find(params).skip(skip)
    if (limit > 0) {
      query.limit(limit)
    }
    return await query.sort(order_by).lean()
  }

  async isDataByIdExists(_id = '') {
    return this.getData({ _id })
  }

  async softDeleteById(id) {
    const existingData = await this.getData({ _id: id })
    if (existingData) {
      existingData.deleted = true
      return await existingData.save()
    }
  }
  async hardDeleteById(id) {
    return await this.hardDelete({ _id: id })
  }

  async hardDelete(condition) {
    return this.#module_model.findOneAndDelete(condition)
  }

  async bulkDeleteDataByFilter(filter = {}) {
    return await this.updateMany(filter, { deleted: true, active: false })
  }

  async findOneData(
    params = {},
    projection_query = {},
    populate_query = [],
    leanDocument = false
  ) {
    const findOneQuery = this.#module_model
      .findOne(params, projection_query)
      .populate(populate_query)
    return leanDocument ? await findOneQuery.lean() : await findOneQuery
  }

  async findByIdAndUpdate(id, update_query = {}, options = {}) {
    return await this.#module_model.findByIdAndUpdate(id, update_query, options)
  }

  async findOneAndUpdate(params = {}, update_query = {}, options = {}) {
    return await this.#module_model.findOneAndUpdate(
      params,
      update_query,
      options
    )
  }
  
  async updateOne(params = {}, update_query = {}, options = {}) {
    return await this.#module_model.updateOne(
      params,
      update_query,
      options
    )
  }

  async isDataExists(params = {}) {
    return await this.#module_model.exists(params)
  }

  async findData(
    params = {},
    projection_query = { deleted: 0 },
    populate_query = [],
    limit = 10,
    skip = 0,
    leanDocuments = false,
    sort_query = { _id: -1 },
    options = {}
  ) {
    const findQuery = this.#module_model
      .find(params, projection_query, options)
      .sort(sort_query)
      .limit(limit)
      .skip(skip)
      .populate(populate_query)
    return leanDocuments ? await findQuery.lean() : await findQuery
  }

  async findLeanData(
    params = {},
    projection_query = { deleted: 0 },
    populate_query = [],
    limit = 10,
    skip = 0,
    sort_query = { _id: -1 }
  ) {
    return await this.findData(
      params,
      projection_query,
      populate_query,
      limit,
      skip,
      true,
      sort_query
    )
  }

  createNew(params = {}) {
    return new this.#module_model(params)
  }

  async toggleActive(id, key = 'active') {
    return await this.findOneAndUpdate(
      { _id: id },
      [{ $set: { [key]: { $not: `$${key}` } } }],
      { new: true }
    )
  }

  /**
   * Creates a query object based on provided filters
   * @param {Array<string>} ids Array of document IDs
   * @param {Object} additionalFilters Optional additional filters
   * @returns {Object} MongoDB query object
   */
  #createMultiDeleteQueryObject(ids, additionalFilters = {}) {
    const query = {
      _id: { $in: ids },
      ...additionalFilters
    }
    return query
  }

  /**
   * Soft deletes multiple documents by their IDs
   * @param {Array<string>} ids Array of document IDs to be soft deleted
   * @param {Object} options Additional options (filters, callback)
   * @returns {Promise<Object>} Result of the delete operation
   */
  async softDeleteMany(ids, options = {}) {
    const { filters = {}, afterDeleteCallback = async docs => {} } = options

    const query = this.#createMultiDeleteQueryObject(ids, {
      ...filters,
      deleted: false
    })

    const updateResult = await this.#module_model.updateMany(
      query,
      {
        $set: {
          active: false,
          deleted: true
        }
      },
      { new: true }
    )

    if (afterDeleteCallback) {
      const deletedDocuments = await this.#module_model.find({
        _id: { $in: ids },
        deleted: true
      })
      await afterDeleteCallback(deletedDocuments)
    }

    return {
      success: true,
      deletedCount: updateResult.modifiedCount,
      matchedCount: updateResult.matchedCount
    }
  }

  /**
   * Hard deletes multiple documents by their IDs
   * @param {Array<string>} ids Array of document IDs to be permanently deleted
   * @param {Object} options Additional options (filters, callback)
   * @returns {Promise<Object>} Result of the delete operation
   */
  async hardDeleteMany(ids, options = {}) {
    const { filters = {}, afterDeleteCallback = async docs => {} } = options
    const query = this.#createMultiDeleteQueryObject(ids, filters)

    let documentsToDelete
    if (afterDeleteCallback) {
      documentsToDelete = await this.findData(query)
    }

    const deleteResult = await this.deleteData(query)

    if (afterDeleteCallback && documentsToDelete) {
      await afterDeleteCallback(documentsToDelete)
    }

    return {
      success: true,
      deletedCount: deleteResult.deletedCount
    }
  }

  async bulkWrite(data) {
    return await this.#module_model.bulkWrite(data)
  }

  async manageSortOrder(options) {
    const { action, locationId, parentId = null, type, sortOrder } = options

    const getBaseQuery = (excludeLocationId = null) => ({
      deleted: false,
      parent: parentId,
      ...(type ? { type } : {}),
      ...(excludeLocationId ? { _id: { $ne: excludeLocationId } } : {})
    })

    // Find max sort order for the current parent/type
    const findMaxSortOrder = async () => {
      const maxLocation = await this.getData(
        getBaseQuery(),
        { sortOrder: 1 },
        { sortOrder: -1 }
      )
      return maxLocation ? maxLocation.sortOrder : 0
    }

    switch (action) {
      case 'INSERT': {
        // If no sort order provided, append to the end
        if (sortOrder === undefined) {
          const maxSortOrder = await findMaxSortOrder()
          return maxSortOrder + 1
        }

        // Shift existing locations with sort order >= provided sort order
        await this.updateMany(
          {
            ...getBaseQuery(),
            sortOrder: { $gte: sortOrder }
          },
          { $inc: { sortOrder: 1 } }
        )

        return sortOrder
      }

      case 'UPDATE': {
        const location = await this.getDataById(locationId)
        if (!location) {
          throw new Error('Location not found')
        }

        const oldSortOrder = location.sortOrder

        // No change in sort order
        if (oldSortOrder === sortOrder) {
          return sortOrder
        }

        // Determine shift direction and range
        const isMovingUp = sortOrder < oldSortOrder
        const query = {
          ...getBaseQuery(locationId),
          sortOrder: isMovingUp
            ? { $gte: sortOrder, $lt: oldSortOrder }
            : { $gt: oldSortOrder, $lte: sortOrder }
        }

        // Shift locations in the affected range
        await this.updateMany(query, {
          $inc: { sortOrder: isMovingUp ? 1 : -1 }
        })

        return sortOrder
      }

      case 'DELETE': {
        const location = await this.getDataById(locationId)
        if (!location) {
          throw new Error('Location not found')
        }

        // Shift locations after the deleted location
        await this.updateMany(
          {
            ...getBaseQuery(),
            sortOrder: { $gt: location.sortOrder }
          },
          { $inc: { sortOrder: -1 } }
        )

        return null
      }

      case 'REORDER': {
        // Completely replace the sort orders for a set of locations
        const bulkOps = sortOrder.map((locationId, index) => ({
          updateOne: {
            filter: {
              _id: locationId,
              ...getBaseQuery()
            },
            update: { $set: { sortOrder: index + 1 } }
          }
        }))

        await this.bulkWrite(bulkOps)
        return sortOrder
      }

      default:
        throw new Error('Invalid sort order action')
    }
  }
}

module.exports = BaseDbRepo
