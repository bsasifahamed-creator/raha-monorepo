export const debounceWrapper = (
  handlerToDebounce = () => {},
  debounceMs = 800
) => {
  let timer = null
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => handlerToDebounce(...args), debounceMs)
    return () => clearTimeout(timer)
  }
}
