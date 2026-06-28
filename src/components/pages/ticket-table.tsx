'use client'

import * as React from 'react'
import { Ticket } from '@/types'
import { Badge } from '@/components/ui/badge'
import { StatusBadge, PriorityBadge, SentimentBadge, CategoryBadge } from '@/components/shared/badges'
import { SlaBadge } from '@/components/shared/sla-badge'
import { formatDateTime } from '@/lib/format'

export function TicketTable({
  tickets,
  isLoading,
}: {
  tickets: Ticket[]
  isLoading: boolean
}) {
  if (isLoading) {
    return <p>Loading tickets…</p>
  }

  return (
    <div className="space-y-4">
      {tickets.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">No tickets found.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {tickets.map((ticket) => (
            <div key={ticket.id} className="rounded-xl border border-border bg-card p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-lg font-semibold">{ticket.subject}</p>
                  <p className="text-sm text-muted-foreground">{ticket.reference} · {formatDateTime(ticket.createdAt)}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={ticket.status} />
                  <PriorityBadge priority={ticket.priority} />
                  <CategoryBadge category={ticket.category} />
                </div>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-sm text-muted-foreground">AI sentiment</p>
                  <div className="mt-2">
                    {ticket.ai ? <SentimentBadge sentiment={ticket.ai.sentiment} /> : <Badge variant="outline">No AI insight</Badge>}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">SLA status</p>
                  <div className="mt-2">
                    <SlaBadge ticket={ticket} />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tags</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {ticket.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="bg-muted/70 text-muted-foreground">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              {ticket.ai ? (
                <div className="mt-4 rounded-xl border border-border bg-background p-4">
                  <p className="text-sm font-medium">AI analysis</p>
                  <p className="mt-2 text-sm text-muted-foreground">{ticket.ai.summary}</p>
                  {ticket.ai.suggestedSteps.length > 0 ? (
                    <div className="mt-4">
                      <p className="text-sm font-medium">Suggested steps</p>
                      <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground space-y-1">
                        {ticket.ai.suggestedSteps.map((step, index) => (
                          <li key={index}>{step}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
