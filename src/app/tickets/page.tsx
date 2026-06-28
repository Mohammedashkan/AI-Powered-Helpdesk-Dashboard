'use client'

import * as React from 'react'
import { useQuery } from '@tanstack/react-query'
import { TicketTable } from '@/components/pages/ticket-table'
import { fetchTickets } from '@/lib/helpdesk'
import { useTicketStream } from '@/lib/use-ticket-stream'

export default function TicketsPage() {
  const ticketsQuery = useQuery({
    queryKey: ['tickets'],
    queryFn: fetchTickets,
    refetchInterval: 15000,
  })

  useTicketStream()

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Tickets</h1>
          <p className="text-sm text-muted-foreground">View ticket status, AI insights, and SLA risk.</p>
        </div>
      </div>
      <TicketTable tickets={ticketsQuery.data ?? []} isLoading={ticketsQuery.isLoading} />
    </div>
  )
}
