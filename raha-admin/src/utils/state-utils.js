export const updateStateObjectArray = (setState, findFn, update = {}) => {
  setState((prev) =>
    prev.map((item, itemIndex) =>
      findFn(item, itemIndex) ? { ...item, ...update } : item
    )
  )
}

export const appendStateArray = (setState, value) => {
  setState((prev) => [...prev, value])
}
