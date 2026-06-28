'use client'

import * as React from 'react'
import { useQueryClient } from '@tanstack/react-query'
import type { Ticket } from '@/types'
import type { TicketStreamEvent } from '@/lib/event-bus'

export function useTicketStream() {
  const queryClient = useQueryClient()

  React.useEffect(() => {
    const eventSource = new EventSource('/api/tickets/stream')

    eventSource.addEventListener('ticket.created', (event) => {
      const payload = event instanceof MessageEvent ? (JSON.parse(event.data) as Ticket) : null
      if (payload) {
        queryClient.invalidateQueries({ queryKey: ['tickets'] })
      }
    })

    eventSource.addEventListener('error', () => {
      eventSource.close()
    })

    return () => {
      eventSource.close()
    }
  }, [queryClient])
}
