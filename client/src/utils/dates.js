export function toISODate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function addDays(date, days) {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

// Parses a YYYY-MM-DD string as a local date so timezones don't shift the day.
export function parseISODate(iso) {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function formatDate(iso, options = { month: 'short', day: 'numeric' }) {
  return parseISODate(iso).toLocaleDateString('en-US', options)
}

export function daysUntil(iso) {
  const today = parseISODate(toISODate(new Date()))
  const target = parseISODate(iso)
  return Math.round((target - today) / (1000 * 60 * 60 * 24))
}

export function describeDeadline(iso) {
  const days = daysUntil(iso)
  if (days < 0) return `${Math.abs(days)}d overdue`
  if (days === 0) return 'Due today'
  if (days === 1) return 'Due tomorrow'
  return `Due in ${days}d`
}
