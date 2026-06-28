'use client'

import * as React from 'react'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { getSlaState, formatDuration, type SlaStatus } from '@/lib/sla'
import { formatDateTime } from '@/lib/format'
import type { Ticket } from '@/types'

const SLA_STYLE: Record<
  SlaStatus,
  { className: string; label: string; dot: string }
> = {
  on_track: {
    className: 'bg-success/10 text-success border-success/30',
    label: 'On track',
    dot: 'bg-success',
  },
  at_risk: {
    className: 'bg-warning/10 text-warning border-warning/30',
    label: 'At risk',
    dot: 'bg-warning',
  },
  breached: {
    className: 'bg-destructive/10 text-destructive border-destructive/30',
    label: 'Breached',
    dot: 'bg-destructive',
  },
  met: {
    className: 'bg-muted text-muted-foreground border-border',
    label: 'Met',
    dot: 'bg-muted-foreground',
  },
}

/**
 * Live SLA chip. Re-renders every 30s so the countdown stays fresh without
 * forcing the parent list to poll.
 */
export function SlaBadge({ ticket }: { ticket: Pick<Ticket, 'slaDueAt' | 'createdAt' | 'status' | 'resolvedAt'> }) {
  const [, force] = React.useReducer((x) => x + 1, 0)
  React.useEffect(() => {
    const t = setInterval(force, 30_000)
    return () => clearInterval(t)
  }, [])

  const { status, remainingMs } = getSlaState(ticket)
  const style = SLA_STYLE[status]

  const caption =
    status === 'met'
      ? `Resolved within SLA · due ${formatDateTime(ticket.slaDueAt)}`
      : status === 'breached'
        ? `Breached by ${formatDuration(remainingMs)} · was due ${formatDateTime(ticket.slaDueAt)}`
        : `${formatDuration(remainingMs)} remaining · due ${formatDateTime(ticket.slaDueAt)}`

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="inline-flex">
          <Badge variant="outline" className={style.className}>
            <span className={`h-1.5 w-1.5 rounded-full ${style.dot} ${status === 'at_risk' ? 'animate-pulse' : ''}`} aria-hidden />
            {style.label}
          </Badge>
        </div>
      </TooltipTrigger>
      <TooltipContent>{caption}</TooltipContent>
    </Tooltip>
  )
}
