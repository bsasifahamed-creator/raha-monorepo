import { htmlTagRemoverFromString } from "./htmlTagRemover"

export const htmlContentValidator = (errorMessage = 'Please enter message') => (value) => {
  if (!value) return errorMessage
  const text = htmlTagRemoverFromString(value)
  return text.length > 0 || errorMessage
}