import { SLA_TARGETS_HOURS } from '@/lib/constants'
import type { ISODate, Ticket, TicketPriority } from '@/types'

/**
 * SLA helpers.
 *
 * The portfolio build treats all hours as "business hours" (24/7) for
 * simplicity. In production you'd integrate the org's business calendar;
 * the function boundary (`computeSlaDueAt`) stays the same.
 */

const MS_PER_HOUR = 3_600_000

export function computeSlaDueAt(
  createdAt: Date | ISODate,
  priority: TicketPriority,
): ISODate {
  const start = new Date(createdAt)
  const hours = SLA_TARGETS_HOURS[priority]
  return new Date(start.getTime() + hours * MS_PER_HOUR).toISOString()
}

export type SlaStatus = 'on_track' | 'at_risk' | 'breached' | 'met'

export interface SlaState {
  status: SlaStatus
  /** Milliseconds remaining (negative when breached). */
  remainingMs: number
  /** Fraction of the SLA window elapsed, 0..1 (can exceed 1 if breached). */
  progress: number
}

/**
 * Classify a ticket's SLA health.
 * - `at_risk` when < 25% of the window remains while still open.
 * - `breached` when past the due date while still open.
 * - `met` when resolved/closed before the due date.
 */
export function getSlaState(ticket: Pick<Ticket, 'slaDueAt' | 'createdAt' | 'status' | 'resolvedAt'>): SlaState {
  const now = Date.now()
  const created = new Date(ticket.createdAt).getTime()
  const due = new Date(ticket.slaDueAt).getTime()
  const window = due - created || 1

  const remainingMs = due - now
  const progress = clamp01((now - created) / window)

  if (ticket.status === 'resolved' || ticket.status === 'closed') {
    const resolved = ticket.resolvedAt ? new Date(ticket.resolvedAt).getTime() : now
    return {
      status: resolved <= due ? 'met' : 'breached',
      remainingMs: due - resolved,
      progress: clamp01((resolved - created) / window),
    }
  }

  let status: SlaStatus
  if (remainingMs <= 0) status = 'breached'
  else if (remainingMs < window * 0.25) status = 'at_risk'
  else status = 'on_track'

  return { status, remainingMs, progress }
}

function clamp01(n: number): number {
  return Math.max(0, Math.min(1, n))
}

/** Human "in 3h 12m" / "2h 5m ago" style label for a duration. */
export function formatDuration(ms: number): string {
  const abs = Math.abs(ms)
  const hours = Math.floor(abs / MS_PER_HOUR)
  const mins = Math.floor((abs % MS_PER_HOUR) / 60_000)
  const sign = ms < 0 ? '-' : ''
  if (hours >= 24) {
    const days = Math.floor(hours / 24)
    return `${sign}${days}d ${hours % 24}h`
  }
  if (hours > 0) return `${sign}${hours}h ${mins}m`
  return `${sign}${mins}m`
}
