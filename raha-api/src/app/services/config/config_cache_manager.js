const configRepo = require('../../repos/ConfigRepo')
const { logError } = require('../../../core/utility/log_utility')

class ConfigCacheManager {
  static #instance = null
  #configCache = null

  static getInstance() {
    if (!ConfigCacheManager.#instance) {
      ConfigCacheManager.#instance = new ConfigCacheManager()
    }
    return ConfigCacheManager.#instance
  }

  async getConfig(projection = {}) {
    if (!this.#configCache) {
      try {
        this.#configCache = await configRepo.getLeanData({}, projection)
        if (!this.#configCache) {
          logError('Configuration not found')
          return null
        }
      } catch (error) {
        logError('Error loading configuration:', error)
        return null
      }
    }
    return this.#configCache
  }

  clearCache() {
    this.#configCache = null
  }

  async forceRefresh(projection) {
    this.clearCache()
    return await this.getConfig(projection)
  }
}

const configCacheManager = ConfigCacheManager.getInstance()
module.exports = configCacheManager
