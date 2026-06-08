const { startOfDay } = require('date-fns/startOfDay')
const { endOfDay } = require('date-fns/endOfDay')
const { subDays } = require('date-fns/subDays')
const { isAfter } = require('date-fns/isAfter')
const { isFuture } = require('date-fns/isFuture')
const { parse } = require('date-fns/parse')
const { addMonths } = require('date-fns/addMonths')
const { isSameDay } = require('date-fns/isSameDay')
const { subHours } = require('date-fns/subHours')
const { differenceInMinutes } = require('date-fns/differenceInMinutes')
const { subMonths } = require('date-fns/subMonths')
const { getYear } = require('date-fns/getYear')
const { toDate, toZonedTime } = require('date-fns-tz');

const DEFAULT_TIMEZONE = 'Asia/Kolkata'

const {
  formatDate,
  isBefore,
  eachDayOfInterval,
  parseISO,
  format,
  eachWeekOfInterval,
  startOfWeek,
  eachMonthOfInterval,
  eachYearOfInterval,
  startOfYear,
  endOfYear,
  endOfMonth,
  startOfMonth,
  endOfWeek,
  subWeeks,
  addDays
} = require('date-fns')

const getCurrentDate = () => new Date()
module.exports = {
  subHours: (dateToSubtractFrom = new Date(), hourCount = 0) =>
    subHours(dateToSubtractFrom, hourCount),
  subDays: (dateToSubtractFrom = new Date(), dayCount) =>
    subDays(dateToSubtractFrom, dayCount),
  subMonths: (dateToSubtractFrom = new Date(), monthCount) =>
    subMonths(dateToSubtractFrom, monthCount),
  getYear: () => getYear(getCurrentDate()),
  formatDate,
  isAfter,
  differenceInMinutes: (laterDate = new Date(), earlyDate = new Date()) =>
    differenceInMinutes(laterDate, earlyDate),
  isFuture,
  getDateMonthsAfter: (monthCount, date = new Date()) =>
    addMonths(date, monthCount),
  startOfDay: (date = new Date()) => startOfDay(date),
  endOfDay,
  addDays,
  isBefore,
  convertDDMMYYYYDateToNativeDate: (
    dateString = '',
    tweakToEndOfDay = false,
    tweakToStartOfDay = false,
    format = 'dd - MM - yyyy'
  ) => {
    // dateString should be in DD-MM-YYYY format
    const generatedDate = parse(dateString, format, getCurrentDate())
    if (tweakToEndOfDay) {
      return endOfDay(generatedDate)
    } else if (tweakToStartOfDay) {
      return startOfDay(generatedDate)
    }
    return generatedDate
  },
  convertDateToNativeDate: (
    dateString = '',
    tweakToEndOfDay = false,
    tweakToStartOfDay = false,
    format = 'yyyy-MM-dd'
  ) => {
    // dateString should be in YYYY-MM-DD format
    const generatedDate = parse(dateString, format, getCurrentDate())
    // Check if the date is valid
    if (isNaN(generatedDate.getTime())) {
      throw new Error('Invalid date generated')
    }
    if (tweakToEndOfDay) {
      return endOfDay(generatedDate)
    } else if (tweakToStartOfDay) {
      return startOfDay(generatedDate)
    }
    return generatedDate
  },
  areTwoDatesSame: (firstDate = new Date(), secondDate = new Date()) =>
    isSameDay(firstDate, secondDate),
  getCurrentDate: (tweakToStartOfDay = false) => {
    const currentDate = getCurrentDate()
    if (tweakToStartOfDay) {
      return startOfDay(currentDate)
    }
    return currentDate
  },
  generateDynamicDateRange: (interval, firstYear = 2024) => {
    const today = new Date()

    switch (interval) {
      case 'Daily': {
        const startDate = subDays(today, 9)
        const endDate = endOfDay(today)
        return {
          dates: eachDayOfInterval({ start: startDate, end: endDate }).map(
            date => format(date, 'yyyy-MM-dd')
          ),
          startDate,
          endDate
        }
      }

      case 'Weekly': {
        const fourWeeksAgo = subWeeks(today, 4) // Start date, four weeks before today
        const endOfLastWeek = endOfWeek(today, { weekStartsOn: 1 }) // End of the current week
        return {
          dates: eachWeekOfInterval(
            { start: fourWeeksAgo, end: endOfLastWeek },
            { weekStartsOn: 1 }
          ).map(weekStart => {
            const adjustedWeekStart =
              weekStart < fourWeeksAgo ? fourWeeksAgo : weekStart
            return {
              start: format(
                startOfWeek(adjustedWeekStart, { weekStartsOn: 1 }),
                'yyyy-MM-dd'
              ),
              end: format(
                endOfWeek(adjustedWeekStart, { weekStartsOn: 1 }),
                'yyyy-MM-dd'
              )
            }
          }),
          startDate: startOfWeek(fourWeeksAgo, { weekStartsOn: 1 }),
          endDate: endOfLastWeek
        }
      }

      // case 'Weekly': {
      //   const monthStart = startOfMonth(today);
      //   const monthEnd = endOfMonth(today)
      //   return {
      //     // dates: eachWeekOfInterval({ start: monthStart, end: monthEnd }).map(
      //     //   weekStart => format(startOfWeek(weekStart, { weekStartsOn: 1 }), 'yyyy-MM-dd')
      //     // ),
      //     dates: eachWeekOfInterval({ start: monthStart, end: monthEnd },  { weekStartsOn: 1 } ).map(weekStart => {
      //       const adjustedWeekStart = weekStart < monthStart ? monthStart : weekStart;
      //       return {
      //         start: format(startOfWeek(adjustedWeekStart, { weekStartsOn: 1 }), 'yyyy-MM-dd'),
      //         end: format(endOfWeek(adjustedWeekStart, { weekStartsOn: 1 }), 'yyyy-MM-dd')
      //       };
      //     }),
      //     startDate: monthStart,
      //     endDate: monthEnd
      //   }
      // }

      case 'Monthly': {
        const startDate = startOfYear(today)
        const endDate = endOfYear(today)
        return {
          dates: eachMonthOfInterval({ start: startDate, end: endDate }).map(
            date => format(date, 'yyyy-MM')
          ),
          startDate: startDate,
          endDate: endDate
        }
      }

      case 'Yearly': {
        const startDate = parseISO(`${firstYear}-01-01`)
        const endDate = endOfYear(today)
        return {
          dates: eachYearOfInterval({ start: startDate, end: endDate }).map(
            date => format(date, 'yyyy')
          ),
          startDate: startOfDay(startDate),
          endDate: endDate
        }
      }

      default:
        throw new Error('Unsupported interval')
    }
  },
  getCurrentDateUTC: () => {
    return toDate(new Date(), { timeZone: DEFAULT_TIMEZONE });
  },

  getStartOfDayUTC: (date = new Date()) => {
    const zonedDate = toZonedTime(date, DEFAULT_TIMEZONE);
    const startOfDayIST = startOfDay(zonedDate);
    return toDate(startOfDayIST, { timeZone: DEFAULT_TIMEZONE });
  },

  getEndOfDayUTC: (date = new Date()) => {
    const zonedDate = toZonedTime(date, DEFAULT_TIMEZONE);
    const endOfDayIST = endOfDay(zonedDate);
    return toDate(endOfDayIST, { timeZone: DEFAULT_TIMEZONE });
  },

  convertAgeToBirthdate: (age) => {
    const today = new Date()
    const birthYear = today.getFullYear() - age
    return new Date(Date.UTC(birthYear, 0, 1)) // January is month 0 in JS Date
  },
  convertBirthDateToAge: (birthdate) => {
    const today = new Date()
    const birthdateObj = new Date(birthdate)
    return today.getFullYear() - birthdateObj.getFullYear()
  }

}
