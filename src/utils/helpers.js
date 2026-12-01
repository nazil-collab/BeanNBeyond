import { siteInfo } from '../data/navigation'

/** Join class names, skipping falsy values. */
export const cn = (...classes) => classes.filter(Boolean).join(' ')

export const instagramUrl = (handle = siteInfo.instagram) => `https://www.instagram.com/${handle}/`

export const mapsUrl = (query = siteInfo.mapsQuery) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export const telUrl = (phone = siteInfo.phone) => `tel:${phone.replace(/[^+\d]/g, '')}`

export const currentYear = () => new Date().getFullYear()

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/** Inline style helper for staggered reveal delays. */
export const delay = (index, step = 90) => ({ '--d': `${index * step}ms` })
