const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
const queryCache = new Map();

const getCacheKey = params => JSON.stringify(params);

const getFromCache = cacheKey => {
  const cached = queryCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }
  queryCache.delete(cacheKey);
  return null;
};

const setCache = (cacheKey, data) => {
  queryCache.set(cacheKey, { data, timestamp: Date.now() });
  if (queryCache.size > 100) {
    const now = Date.now();
    for (const [key, value] of queryCache) {
      if (now - value.timestamp > CACHE_TTL) {
        queryCache.delete(key);
      }
    }
  }
};

module.exports = { getCacheKey, getFromCache, setCache };
