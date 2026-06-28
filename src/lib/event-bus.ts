import type { Ticket } from '@/types'

export type TicketStreamEvent = {
  type: 'ticket.created' | 'ticket.updated'
  ticket: Ticket
}

const ticketEventListeners = new Set<(event: TicketStreamEvent) => void>()

export function emitTicketEvent(event: TicketStreamEvent) {
  ticketEventListeners.forEach((listener) => listener(event))
}

export function onTicketEvent(listener: (event: TicketStreamEvent) => void) {
  ticketEventListeners.add(listener)
  return () => ticketEventListeners.delete(listener)
}
