import { DEFAULT_TIMEZONE, LOCAL_DIFF_TO_UTC } from '@/constants/app/constants'
import {
  format,
  parseISO,
  startOfWeek,
  addDays,
} from 'date-fns'
// export const convertDateToUtcPlusLocal = (dateInput) => {
//   if (!dateInput) throw new Error('Invalid date input')

//   const isUtc =
//     typeof dateInput === 'string' && /Z|[+-]\d{2}:?\d{2}$/.test(dateInput)

//   const date = new Date(dateInput)
//   if (isNaN(date)) throw new Error('Invalid date input')

//   if (isUtc) {
//     // Already UTC → just add LOCAL_DIFF_TO_UTC
//     return new Date(
//       Date.UTC(
//         date.getUTCFullYear(),
//         date.getUTCMonth(),
//         date.getUTCDate(),
//         date.getUTCHours() + LOCAL_DIFF_TO_UTC,
//         date.getUTCMinutes(),
//         date.getUTCSeconds()
//       )
//     )
//   } else {
//     // Local time → convert to UTC, then add LOCAL_DIFF_TO_UTC
//     return new Date(
//       Date.UTC(
//         date.getFullYear(),
//         date.getMonth(),
//         date.getDate(),
//         date.getHours() - date.getTimezoneOffset() / 60 + LOCAL_DIFF_TO_UTC,
//         date.getMinutes(),
//         date.getSeconds()
//       )
//     )
//   }
// }

/**
 * The format string supports the following placeholders:
 * - `DD` - Day of the month, 2 digits (e.g., `01`)
 * - `MMM` - Abbreviated month name (e.g., `Dec`)
 * - `MMMM` - Full month name (e.g., `December`)
 * - `MM` - Numeric month, 2 digits (e.g., `12`)
 * - `YYYY` - Full year (e.g., `2024`)
 * - `YY` - Two-digit year (e.g., `24`)
 * - `ddd` - Abbreviated weekday name (e.g., `Sun`)
 * - `dddd` - Full weekday name (e.g., `Sunday`)
 * - `HH` - Hour in 24-hour format, 2 digits (e.g., `14`)
 * - `hh` - Hour in 12-hour format, 2 digits (e.g., `02`)
 * - `mm` - Minute, 2 digits (e.g., `35`)
 * - `ss` - Second, 2 digits (e.g., `45`)
 * - `a` - Lowercase am/pm (e.g., `am` or `pm`)
 * - `A` - Uppercase AM/PM (e.g., `AM` or `PM`)
 */
// export const formatDate = (dateString, format = 'DD MMM YYYY') => {
//   const date = new Date(dateString)

//   // Check if the date is invalid
//   if (isNaN(date.getTime())) {
//     return ''
//   }

//   // Convert to 12-hour format and get am/pm
//   const hours12 = date.getHours() % 12 || 12
//   const ampm = date.getHours() < 12 ? 'am' : 'pm'
//   const AMPM = ampm.toUpperCase()

//   const values = {
//     DD: String(date.getDate()).padStart(2, '0'),
//     MMMM: date.toLocaleString('en-US', { month: 'long' }),
//     MMM: date.toLocaleString('en-US', { month: 'short' }),
//     MM: String(date.getMonth() + 1).padStart(2, '0'),
//     YYYY: date.getFullYear(),
//     YY: String(date.getFullYear()).slice(-2),
//     dddd: date.toLocaleString('en-US', { weekday: 'long' }),
//     ddd: date.toLocaleString('en-US', { weekday: 'short' }),
//     HH: String(date.getHours()).padStart(2, '0'),
//     hh: String(hours12).padStart(2, '0'),
//     mm: String(date.getMinutes()).padStart(2, '0'),
//     ss: String(date.getSeconds()).padStart(2, '0'),
//     a: ampm,
//     A: AMPM
//   }

//   // Replace all placeholders in the format string
//   return format.replace(
//     /dddd|MMMM|DD|MMM|MM|YYYY|YY|ddd|HH|hh|mm|ss|a|A/g,
//     (match) => values[match]
//   )
// }

// export const formatDate = (
//   dateString,
//   format = 'DD MMM YYYY',
//   convertTimeZon = true,
//   timeZone = DEFAULT_TIMEZONE
// ) => {
//   const date = new Date(dateString)
//   if (isNaN(date.getTime())) {
//     return ''
//   }
//   // Extract parts in the given timezone
//   const options = {
//     timeZone,
//     year: 'numeric',
//     month: '2-digit',
//     day: '2-digit',
//     weekday: 'long',
//     hour: '2-digit',
//     minute: '2-digit',
//     second: '2-digit',
//     hour12: false
//   }
//   const parts = new Intl.DateTimeFormat('en-US', options).formatToParts(date)
//   const map = Object.fromEntries(parts.map(p => [p.type, p.value]))
//   const hours24 = Number(map.hour)
//   const hours12 = hours24 % 12 || 12
//   const ampm = hours24 < 12 ? 'am' : 'pm'
//   const values = {
//     DD: map.day,
//     MMMM: new Intl.DateTimeFormat('en-US', { month: 'long', timeZone }).format(date),
//     MMM: new Intl.DateTimeFormat('en-US', { month: 'short', timeZone }).format(date),
//     MM: map.month,
//     YYYY: map.year,
//     YY: map.year.slice(-2),
//     dddd: map.weekday,
//     ddd: map.weekday.slice(0, 3),
//     HH: String(hours24).padStart(2, '0'),
//     hh: String(hours12).padStart(2, '0'),
//     mm: map.minute,
//     ss: map.second,
//     a: ampm,
//     A: ampm.toUpperCase()
//   }
//   return format.replace(
//     /dddd|MMMM|DD|MMM|MM|YYYY|YY|ddd|HH|hh|mm|ss|a|A/g,
//     match => values[match]
//   )
// }

export const formatDate = (
  dateString,
  format = 'DD MMM YYYY',
  convertTimeZon = true,
  timeZone = DEFAULT_TIMEZONE
) => {
  const date = new Date(dateString)
  if (isNaN(date.getTime())) {
    return ''
  }

  // Determine the options based on whether to convert time zone
  const options = {
    ...(convertTimeZon ? { timeZone } : {}),
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }

  const formatter = new Intl.DateTimeFormat('en-US', options)
  const parts = formatter.formatToParts(date)
  const map = Object.fromEntries(parts.map(p => [p.type, p.value]))

  const hours24 = Number(map.hour)
  const hours12 = hours24 % 12 || 12
  const ampm = hours24 < 12 ? 'am' : 'pm'

  const monthOptions = { month: 'long' }
  const shortMonthOptions = { month: 'short' }
  if (convertTimeZon) {
    monthOptions.timeZone = timeZone
    shortMonthOptions.timeZone = timeZone
  }

  const values = {
    DD: map.day,
    MMMM: new Intl.DateTimeFormat('en-US', monthOptions).format(date),
    MMM: new Intl.DateTimeFormat('en-US', shortMonthOptions).format(date),
    MM: map.month,
    YYYY: map.year,
    YY: map.year.slice(-2),
    dddd: map.weekday,
    ddd: map.weekday.slice(0, 3),
    HH: String(hours24).padStart(2, '0'),
    hh: String(hours12).padStart(2, '0'),
    mm: map.minute,
    ss: map.second,
    a: ampm,
    A: ampm.toUpperCase()
  }

  return format.replace(
    /dddd|MMMM|DD|MMM|MM|YYYY|YY|ddd|HH|hh|mm|ss|a|A/g,
    match => values[match]
  )
}


export const formatDateWithTodayTomorrow = (date) => {
  const inputDate = new Date(date)
  const today = new Date()
  const tomorrow = new Date()
  tomorrow.setDate(today.getDate() + 1)

  const inputDateStr = inputDate.toDateString()
  const todayStr = today.toDateString()
  const tomorrowStr = tomorrow.toDateString()

  if (inputDateStr === todayStr) return 'Today'
  if (inputDateStr === tomorrowStr) return 'Tomorrow'
  return formatDate(inputDate)
}
// export const convertUtcToLocalTime = (utcIsoString) => {
//   if (!utcIsoString) return ''

//   const date = new Date(utcIsoString)
//   if (isNaN(date.getTime())) return ''

//   let uaeHours = date.getUTCHours() + LOCAL_DIFF_TO_UTC
//   const uaeMinutes = date.getUTCMinutes()
//   if (uaeHours >= 24) {
//     uaeHours -= 24
//   }
//   const period = uaeHours >= 12 ? 'PM' : 'AM'

//   const displayHours =
//     uaeHours === 0 ? 12 : uaeHours > 12 ? uaeHours - 12 : uaeHours

//   return `${displayHours}:${String(uaeMinutes).padStart(2, '0')} ${period}`
// }
// export const convertlocalTimeToUtc = (localTimeString) => {
//   if (!localTimeString) return ''

//   const time12HourRegex = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i
//   const time24HourRegex = /^(\d{1,2}):(\d{2})$/

//   let hours, minutes

//   if (time12HourRegex.test(localTimeString.trim())) {
//     const match = localTimeString.trim().match(time12HourRegex)
//     hours = parseInt(match[1])
//     minutes = parseInt(match[2])
//     const period = match[3].toUpperCase()

//     if (period === 'AM' && hours === 12) {
//       hours = 0
//     } else if (period === 'PM' && hours !== 12) {
//       hours += 12
//     }
//   } else if (time24HourRegex.test(localTimeString.trim())) {
//     const [h, m] = localTimeString.trim().split(':').map(Number)
//     hours = h
//     minutes = m
//   } else {
//     return ''
//   }

//   let utcHours = hours - 4

//   if (utcHours < 0) {
//     utcHours += 24
//   }

//   return `${String(utcHours).padStart(2, '0')}:${String(minutes).padStart(
//     2,
//     '0'
//   )}`
// }

export const getRelativeDayString = (dateInput, timeZone = DEFAULT_TIMEZONE) => {
  if (!dateInput) return ''
  const inputDate = new Date(dateInput)
  if (isNaN(inputDate.getTime())) return ''
  // helper to get YYYY-MM-DD string in given timezone
  const getYMD = (date, tz) => {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: tz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(date)
    const year = parts.find(p => p.type === 'year').value
    const month = parts.find(p => p.type === 'month').value
    const day = parts.find(p => p.type === 'day').value
    return `${year}-${month}-${day}`
  }
  const todayStr = getYMD(new Date(), timeZone)
  const inputStr = getYMD(inputDate, timeZone)
  const today = new Date(todayStr)
  const inputDay = new Date(inputStr)
  const diffMs = inputDay.getTime() - today.getTime()
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24))
  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Tomorrow'
  if (diffDays === -1) return 'Yesterday'
  if (diffDays > 1) return `+${diffDays} Days`
  return `${Math.abs(diffDays)} Days ago`
}

export const isFutureTime = (timeInput) => {
  return new Date(timeInput).getTime() > Date.now()
}

export const  mergeDateAndTime = (day, time) => {
  const dayDate = new Date(day);
  const timeDate = new Date(time);

  if (isNaN(dayDate) || isNaN(timeDate)) {
    throw new Error("Invalid date input");
  }

  const merged = new Date(Date.UTC(
    dayDate.getUTCFullYear(),
    dayDate.getUTCMonth(),
    dayDate.getUTCDate(),
    timeDate.getUTCHours(),
    timeDate.getUTCMinutes(),
    timeDate.getUTCSeconds(),
    timeDate.getUTCMilliseconds()
  ));

  return merged.toISOString();
}


export const formatChartLabel = (label, period = 'Monthly') => {
  const date = parseISO(label)
  switch (period) {
    case 'Monthly':
      return format(date, 'MMM').toUpperCase() // "JAN"
    case 'Yearly':
      return format(date, 'yyyy') // "2024"
    case 'Daily': {
      return format(date, 'dd EEE') // "27 Wed"
    }
    case 'Weekly': {
      const weekStart = startOfWeek(date, { weekStartsOn: 1 })
      const weekEnd = addDays(weekStart, 6)
      const formattedWeekStart = format(weekStart, 'MMM dd').toUpperCase()
      const formattedWeekEnd = format(weekEnd, 'dd').toUpperCase()
      return `${formattedWeekStart} - ${formattedWeekEnd}` // "NOV 25 - 01"
    }
    default:
      return label
  }
}