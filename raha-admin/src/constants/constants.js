export const scheduleStatuses = {
  draft: 'not submitted',
  approved: 'Approved',
  rejected: 'Rejected',
  pending: 'Waiting for Approval'
}

export const projectStatuses = {
  hold: 'On Hold',
  closed: 'Closed',
  ongoing: 'ongoing',
  pending: 'Pending',
  delayed: 'Delayed'
}

export const ToastTypes = {
  success: 'Success',
  failed: 'Failed'
}

export const accessTokenKey = 'accessTokenAdmin'

export const DAYSOFWEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday'
]

export const RedeemTypes = [
  { label: 'First Time', value: 'firstTime' },
  { label: 'Second Time', value: 'secondTime' },
  { label: 'Event', value: 'event' }
]
export const Status = [
  { label: 'Upcoming', value: 'Upcoming' },
  { label: 'Active', value: 'Active' },
  { label: 'Expired', value: 'Expired' }
]
export const TIME_OPTIONS = Array.from({ length: 24 }, (_, i) => {
  const hour12 = i % 12 || 12
  const ampm = i < 12 ? 'AM' : 'PM'
  const hourStr12 = hour12.toString().padStart(2, '0')
  const hourStr24 = i.toString().padStart(2, '0')

  return {
    label: `${hourStr12}:00 ${ampm}`,
    value: `${hourStr24}:00`
  }
})
