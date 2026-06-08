module.exports = {
  // key should be direct accessible (level 0)
  arrayFinder:
    (array = [], key) =>
    value =>
      array.find(eachElement => eachElement[key] === value),
  chunkArray: (array, size) => {
    return Array.from({ length: Math.ceil(array.length / size) }, (_, i) =>
      array.slice(i * size, (i + 1) * size)
    )
  }
}
