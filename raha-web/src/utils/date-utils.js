import { differenceInDays } from 'date-fns'
import { DEFAULT_TIMEZONE } from '@/constants/app-constants'

const toTimeZone = (date = new Date(), timezone = 'Asia/Kolkata') => {
  const ISTString = new Date(date).toLocaleString('en-US', {
    timeZone: timezone
  })

  return new Date(ISTString)
}
export const isDatesEqual = (date1, date2) => {
  return date1 && date2
    ? date1.getFullYear() === date2?.getFullYear() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate()
    : false
}

export const dateConvert = (
  dateString,
  format = 'DD MMM YYYY',
  timeZone = DEFAULT_TIMEZONE
) => {
  const date = new Date(dateString)
  if (isNaN(date.getTime())) {
    return ''
  }
  // Extract parts in the given timezone
  const options = {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }
  const parts = new Intl.DateTimeFormat('en-US', options).formatToParts(date)
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]))
  const hours24 = Number(map.hour)
  const hours12 = hours24 % 12 || 12
  const ampm = hours24 < 12 ? 'am' : 'pm'
  const values = {
    DD: map.day,
    MMMM: new Intl.DateTimeFormat('en-US', { month: 'long', timeZone }).format(
      date
    ),
    MMM: new Intl.DateTimeFormat('en-US', { month: 'short', timeZone }).format(
      date
    ),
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
    (match) => values[match]
  )
}

export const getTimeDistance = (date, returnPreviousDate = false) => {
  if (date) {
    const now = toTimeZone()
    const past = toTimeZone(date)

    const diffInSeconds = Math.floor((now - past) / 1000)
    if (diffInSeconds < 60) return 'just now'
    const diffInMinutes = Math.floor(diffInSeconds / 60)
    if (diffInMinutes < 60)
      return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`
    const diffInHours = Math.floor(diffInMinutes / 60)
    if (diffInHours < 24)
      return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`
    const diffInDays = Math.floor(diffInHours / 24)
    if (returnPreviousDate && diffInDays > 0) {
      return dateConvert(date, 'DD MMM YYYY')
    }
    if (diffInDays === 1) return 'yesterday'
    if (diffInDays < 7)
      return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`
    if (diffInDays < 30)
      return `${Math.floor(diffInDays / 7)} week${
        Math.floor(diffInDays / 7) > 1 ? 's' : ''
      } ago`
    if (diffInDays < 365)
      return `${Math.floor(diffInDays / 30)} month${
        Math.floor(diffInDays / 30) > 1 ? 's' : ''
      } ago`

    return `${Math.floor(diffInDays / 365)} year${
      Math.floor(diffInDays / 365) > 1 ? 's' : ''
    } ago`
  }
}
export const formatDate = (
  dateString,
  format = 'DD MMM YYYY',
  timeZone = DEFAULT_TIMEZONE
) => {
  const date = new Date(dateString)
  if (isNaN(date.getTime())) {
    return ''
  }
  // Extract parts in the given timezone
  const options = {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }
  const parts = new Intl.DateTimeFormat('en-US', options).formatToParts(date)
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]))
  const hours24 = Number(map.hour)
  const hours12 = hours24 % 12 || 12
  const ampm = hours24 < 12 ? 'am' : 'pm'
  const values = {
    DD: map.day,
    MMMM: new Intl.DateTimeFormat('en-US', { month: 'long', timeZone }).format(
      date
    ),
    MMM: new Intl.DateTimeFormat('en-US', { month: 'short', timeZone }).format(
      date
    ),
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
    (match) => values[match]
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
  return dateConvert(inputDate)
}

export const getRelativeDayString = (
  dateInput,
  timeZone = DEFAULT_TIMEZONE
) => {
  if (!dateInput) return ''

  const inputDate = new Date(dateInput)
  if (isNaN(inputDate.getTime())) return ''

  const toTZMidnightDate = (date, tz) => {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: tz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(date)

    const year = Number(parts.find((p) => p.type === 'year').value)
    const month = Number(parts.find((p) => p.type === 'month').value)
    const day = Number(parts.find((p) => p.type === 'day').value)

    return new Date(Date.UTC(year, month - 1, day))
  }

  const todayTZ = toTZMidnightDate(new Date(), timeZone)
  const targetTZ = toTZMidnightDate(inputDate, timeZone)

  // const future = targetTZ >= todayTZ
  // const start = future ? todayTZ : targetTZ
  // const end = future ? targetTZ : todayTZ

  // let years = end.getUTCFullYear() - start.getUTCFullYear()
  // let months = end.getUTCMonth() - start.getUTCMonth()
  // let days = end.getUTCDate() - start.getUTCDate()

  // if (days < 0) {
  //   months -= 1
  //   const daysInPrevMonth = new Date(
  //     Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), 0)
  //   ).getUTCDate()
  //   days += daysInPrevMonth
  // }
  // if (months < 0) {
  //   years -= 1
  //   months += 12
  // }

  // let value = ''
  // if (years > 0) value = `${years} year${years > 1 ? 's' : ''}`
  // else if (months > 0) value = `${months} month${months > 1 ? 's' : ''}`
  // else if (days > 0) value = `${days} day${days > 1 ? 's' : ''}`
  // else value = 'Today'

  // return future ? value : value === 'Today' ? 'Today' : `${value} ago`

  const diffMs = targetTZ - todayTZ
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Today'

  const absDays = Math.abs(diffDays)
  return diffDays > 0 ? `${absDays} days` : `${absDays} ago`
}

export const getDaysLeft = (endDate, timeZone = DEFAULT_TIMEZONE) => {
  if (!endDate) return ''

  const now = new Date()
  const target = new Date(endDate)
  if (isNaN(target.getTime())) return ''

  const toTZMidnightDate = (date, tz) => {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: tz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(date)

    const year = Number(parts.find((p) => p.type === 'year').value)
    const month = Number(parts.find((p) => p.type === 'month').value)
    const day = Number(parts.find((p) => p.type === 'day').value)

    return new Date(Date.UTC(year, month - 1, day))
  }

  const todayTZ = toTZMidnightDate(now, timeZone)
  const targetTZ = toTZMidnightDate(target, timeZone)

  const future = targetTZ >= todayTZ
  const start = future ? todayTZ : targetTZ
  const end = future ? targetTZ : todayTZ

  let years = end.getUTCFullYear() - start.getUTCFullYear()
  let months = end.getUTCMonth() - start.getUTCMonth()
  let days = end.getUTCDate() - start.getUTCDate()

  if (days < 0) {
    months -= 1
    const daysInPrevMonth = new Date(
      Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), 0)
    ).getUTCDate()
    days += daysInPrevMonth
  }
  if (months < 0) {
    years -= 1
    months += 12
  }

  let value = ''
  if (years > 0) value = `${years} year${years > 1 ? 's' : ''}`
  else if (months > 0) value = `${months} month${months > 1 ? 's' : ''}`
  else if (days > 0) value = `${days} day${days > 1 ? 's' : ''}`
  else value = 'Today'

  if (value === 'Today') return 'Today'
  return future ? `${value} left` : 'Expired'
}

export const formatWeeklyLabel = (label) => {
  if (!label || typeof label !== 'string' || !label.includes('/')) return label

  const [startStr, endStr] = label.split('/')
  const start = new Date(startStr)
  const end = new Date(endStr)
  if (isNaN(start.getTime()) || isNaN(end.getTime())) return label

  const startMonth = dateConvert(start, 'MMM')
  const endMonth = dateConvert(end, 'MMM')

  if (startMonth === endMonth) {
    return `${startMonth} ${start.getDate()}–${end.getDate()}`
  }

  return `${startMonth} ${start.getDate()}–${endMonth} ${end.getDate()}`
}

export const getDifferenceInDays = (start, end) => {
  const date1 = new Date(start)
  const date2 = new Date(end)

  if (isNaN(date1) || isNaN(date2)) return null

  return differenceInDays(date1, date2)
}
