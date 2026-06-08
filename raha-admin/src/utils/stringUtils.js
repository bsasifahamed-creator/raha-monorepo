/**
 * Extracts the initials from a given name.
 *
 * @param {string} name - The name from which to extract initials.
 * @param {number|null} [initials=2] - The number of initials to return. Pass `null` to return all initials.
 * @returns {string} A string containing the extracted initials.
 *
 */
export const getInitials = (name, initials = 2) => {
  if (!name) return ''

  name = name
    .split(' ') // Split the name by spaces
    .filter(Boolean) // Remove any empty strings (in case of multiple spaces)
    .map((word) => word[0].toUpperCase()) // Take the first letter of each word and capitalize it

  if (initials) {
    name = name.slice(0, 2)
  }

  return name.join('')
}

/**
 * Sanitizes a string by trimming leading and trailing whitespace.
 * If the input is not a string, the function returns `undefined`.
 *
 * @param {any} string - The input value to sanitize. Expected to be a string, but can be any type.
 * @returns {string|undefined} - Returns the trimmed string if the input is a valid string.
 *                               Returns `undefined` if the input is not a string or is invalid.
 */
export const sanitizeString = (string) => {
  // Check if the input is a string
  if (typeof string === 'string') {
    return string.trim() // Trim and return the string
  }
  return undefined // Return undefined if the input is not a string
}

/**
 * Replaces placeholders in a URL string with values from a given parameters object.
 *
 * @param {string} url - The URL containing placeholders in the format `{key}`.
 * @param {Object} params - An object containing key-value pairs to replace in the URL.
 * @returns {string} - The URL with placeholders replaced by corresponding values.
 */
export function replaceUrlParams(url, params) {
  return url.replace(/{(\w+)}/g, (_, key) => params[key] || `{${key}}`)
}

export const getFullUrl = (urlPath) => {
  return urlPath ? process.env.NEXT_PUBLIC_API_URL + urlPath : ''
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

export const formatSeconds = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  const formattedMinutes = String(minutes).padStart(2, '0');
  const formattedSeconds = String(seconds).padStart(2, '0');

  return `${formattedMinutes}:${formattedSeconds}`;
}
export function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

export const capitalizeString = (str) => {
  if (str) {
    return str.split(' ')
      .filter(word => word.length > 0) // Remove empty strings
      .map(each => `${each[0]?.toUpperCase() + each?.slice(1)}`)
      .join(' ')
  }
}

export const stringFormatForApi = (str)=>{
  return capitalizeString(sanitizeString(str))
}
