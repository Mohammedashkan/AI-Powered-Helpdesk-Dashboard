import { formatDistanceToNowStrict, format, isToday, isYesterday } from 'date-fns'
import type { ISODate } from '@/types'

/** "3 hours ago" / "in 2 days" — relative time. */
export function timeAgo(iso: ISODate): string {
  try {
    return formatDistanceToNowStrict(new Date(iso), { addSuffix: true })
  } catch {
    return '—'
  }
}

/** "Jun 27, 2026 · 9:41 AM" — absolute, locale-aware. */
export function formatDateTime(iso: ISODate | string): string {
  try {
    return format(new Date(iso), 'MMM d, yyyy · h:mm a')
  } catch {
    return '—'
  }
}

/** "Today at 9:41 AM" / "Yesterday at …" / "Jun 27". */
export function formatSmartDate(iso: ISODate): string {
  const d = new Date(iso)
  if (isToday(d)) return `Today at ${format(d, 'h:mm a')}`
  if (isYesterday(d)) return `Yesterday at ${format(d, 'h:mm a')}`
  return format(d, 'MMM d, yyyy')
}

/** "9:41 AM" only. */
export function formatTime(iso: ISODate): string {
  try {
    return format(new Date(iso), 'h:mm a')
  } catch {
    return '—'
  }
}

/** Number with thousands separators. */
export function formatNumber(n: number): string {
  return new Intl.NumberFormat('en-US').format(n)
}

/** "87.4%". */
export function formatPct(n: number, fractionDigits = 1): string {
  return `${n.toFixed(fractionDigits)}%`
}

/** "4.6 / 5". */
export function formatRating(n: number): string {
  return `${n.toFixed(1)} / 5`
}

/** "2h 30m" / "15m". */
export function formatDuration(ms: number): string {
  const totalMinutes = Math.round(ms / 60000)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  if (hours > 0) {
    return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`
  }
  return `${minutes}m`
}

/** Mask an email for logs/UI: j***@example.com */
export function maskEmail(email: string): string {
  const [name = '', domain] = email.split('@')
  if (!domain) return email
  const masked = name.length <= 2 ? `${name[0] ?? ''}*` : `${name[0]}***${name.slice(-1)}`
  return `${masked}@${domain}`
}

/** Initials for avatars: "Jane Doe" -> "JD". */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('')
}
