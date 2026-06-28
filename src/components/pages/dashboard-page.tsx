'use client'

import * as React from 'react'
import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { fetchTickets, fetchSecurityEvents } from '@/lib/helpdesk'
import { type Ticket } from '@/types'
import { formatDateTime } from '@/lib/format'
import { PriorityBadge, StatusBadge } from '@/components/shared/badges'
import { SlaBadge } from '@/components/shared/sla-badge'
import { TicketCreator } from '@/components/pages/ticket-creator'
import { useTicketStream } from '@/lib/use-ticket-stream'

function TicketRow({ ticket }: { ticket: Ticket }) {
  return (
    <div className="grid gap-4 rounded-xl border border-border bg-card p-4 text-sm sm:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
      <div>
        <p className="font-semibold">{ticket.subject}</p>
        <p className="text-muted-foreground">{ticket.reference} · {ticket.category}</p>
      </div>
      <div className="flex items-center gap-2">
        <StatusBadge status={ticket.status} />
      </div>
      <div className="flex items-center gap-2">
        <PriorityBadge priority={ticket.priority} />
      </div>
      <div className="text-right text-muted-foreground">
        <SlaBadge ticket={ticket} />
      </div>
    </div>
  )
}

export function DashboardPage() {
  const ticketsQuery = useQuery({
    queryKey: ['tickets'],
    queryFn: fetchTickets,
    refetchInterval: 15_000,
  })
  const securityQuery = useQuery({
    queryKey: ['security-events'],
    queryFn: fetchSecurityEvents,
    refetchInterval: 30_000,
  })

  useTicketStream()

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle>Live Helpdesk Overview</CardTitle>
                <CardDescription>AI-assisted ticket triage, SLA risk monitoring, and security events.</CardDescription>
              </div>
              <Button size="sm">New ticket</Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-background p-4">
                <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Open tickets</p>
                <p className="mt-2 text-3xl font-semibold">{ticketsQuery.data?.length ?? '—'}</p>
              </div>
              <div className="rounded-xl border border-border bg-background p-4">
                <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Security alerts</p>
                <p className="mt-2 text-3xl font-semibold">{securityQuery.data?.length ?? '—'}</p>
              </div>
              <div className="rounded-xl border border-border bg-background p-4">
                <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">SLA compliance</p>
                <p className="mt-2 text-3xl font-semibold">92%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Security & anomaly insights</CardTitle>
            <CardDescription>AI anomaly detection flags risky login activity.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {securityQuery.isLoading ? (
              <p>Loading security events...</p>
            ) : securityQuery.error ? (
              <p className="text-destructive">Unable to load security events.</p>
            ) : (
              securityQuery.data?.slice(0, 3).map((event) => (
                <div key={event.id} className="rounded-xl border border-border bg-white p-4 dark:bg-card">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold">{event.type.replace(/_/g, ' ')}</p>
                      <p className="text-sm text-muted-foreground">{event.userEmail}</p>
                    </div>
                    <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/30">
                      {event.anomalyScore.toFixed(2)}
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{event.city}, {event.country}</p>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent tickets</CardTitle>
          <CardDescription>Monitor your top tickets and SLA risk at a glance.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {ticketsQuery.isLoading ? (
            <p>Loading tickets…</p>
          ) : ticketsQuery.error ? (
            <p className="text-destructive">Failed to load tickets.</p>
          ) : (
            ticketsQuery.data?.slice(0, 4).map((ticket) => (
              <TicketRow key={ticket.id} ticket={ticket} />
            ))
          )}
        </CardContent>
      </Card>

      <TicketCreator />
    </div>
  )
}
