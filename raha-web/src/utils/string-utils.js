import { format } from 'date-fns'
import { DEFAULT_CURRENCY } from '@/constants/app-constants'

export default function buildQueryParams(params = {}) {
  if (Object.keys(params).length) {
    const query = new URLSearchParams()

    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          value.forEach((v) => query.append(key, v))
        } else {
          query.append(key, String(value))
        }
      }
    })

    const queryString = query.toString()
    return queryString ? `?${queryString}` : ''
  }
  return ''
}

export const sanitizeString = (string) => {
  // Check if the input is a string
  if (typeof string === 'string') {
    return string.trim() // Trim and return the string
  }
  return undefined // Return undefined if the input is not a string
}

export function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

export const sanitizeResponseMessage = (
  message,
  fallbackMessage = 'Something went wrong. Try again later'
) => {
  if (typeof message === 'string') {
    return message
  } else if (typeof message?.message === 'string') {
    return message?.message
  }
  return fallbackMessage
}

export const formatSeconds = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  const formattedMinutes = String(minutes).padStart(2, '0')
  const formattedSeconds = String(seconds).padStart(2, '0')

  return `${formattedMinutes}:${formattedSeconds}`
}
export const capitalizeString = (str) => {
  if (str) {
    return str
      ?.split(' ')
      ?.map((each) => `${each[0]?.toUpperCase() + each?.slice(1)}`)
      ?.join(' ')
  }
}
export const stringFormatForApi = (str) => {
  return capitalizeString(sanitizeString(str))
}

export const replaceStringWithValues = (string = '', values = {}) => {
  return string.replace(/{(\w+)}/g, (_, key) => values[key] || `{${key}}`)
}

export function replaceUrlParams(url, params) {
  return replaceStringWithValues(url, params)
}
export const sanitizeNumber = (number) => {
  // Check if the input is a valid number
  if (!isNaN(number) && number !== null && number !== '') {
    return Number(number) // Convert and return the number
  }
  return undefined // Return undefined if the input is not a valid number
}

export const formatMonthlyPrice = (amount, currency = DEFAULT_CURRENCY) => {
  const monthly = amount / 12
  return `${currency} ${monthly.toFixed(2)}`
}

// sanitizeDate(date, 'yyyy-MM-dd') -> 2020-01-01
export const sanitizeDate = (date = '', formatToChangeTo = 'yyyy-MM-dd') => {
  if (!date) return ''
  const parsedDate = date instanceof Date ? date : new Date(date)
  if (Number.isNaN(parsedDate.getTime())) return ''
  return format(parsedDate, formatToChangeTo)
}
