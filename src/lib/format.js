export function formatAnomaly(n, digits = 2) {
  if (n == null || Number.isNaN(n)) return '—'
  const sign = n > 0 ? '+' : ''
  return `${sign}${n.toFixed(digits)}`
}

export function isPlaceholder(value) {
  if (!value) return true
  const v = String(value).trim()
  return !v.startsWith('http') || v.includes('PASTE')
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
