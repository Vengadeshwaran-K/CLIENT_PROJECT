// Parses raw numeric-input text into a non-negative number rounded to 2 decimals.
// Empty / invalid input is treated as 0.
export function parseAmount(rawValue) {
  if (rawValue === '' || rawValue === null || rawValue === undefined) return 0
  const n = Number(rawValue)
  if (Number.isNaN(n) || n < 0) return 0
  return Math.round(n * 100) / 100
}

export function formatINR(amount) {
  const n = parseAmount(amount)
  const formatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
    minimumFractionDigits: n % 1 === 0 ? 0 : 2,
  }).format(n)
  return `₹${formatted}`
}
