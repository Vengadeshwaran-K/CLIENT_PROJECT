const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

function pad2(n) {
  return String(n).padStart(2, '0')
}

export function todayISO() {
  const d = new Date()
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
}

// '2026-12-21' -> '21 Dec 2026'
export function formatDisplayDate(isoDate) {
  if (!isoDate) return ''
  const [y, m, d] = isoDate.split('-').map(Number)
  if (!y || !m || !d) return ''
  return `${d} ${MONTHS[m - 1]} ${y}`
}

// '2026-12-21' -> '21-12-2026'
export function formatReportDate(isoDate) {
  if (!isoDate) return ''
  const [y, m, d] = isoDate.split('-')
  if (!y || !m || !d) return ''
  return `${pad2(Number(d))}-${pad2(Number(m))}-${y}`
}

// '2026-12-21' -> '21-12-2026' (filename-safe)
export function formatFileDate(isoDate) {
  return formatReportDate(isoDate)
}
