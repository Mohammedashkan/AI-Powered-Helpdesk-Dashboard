import { NextResponse } from 'next/server'

import { onTicketEvent, type TicketStreamEvent } from '@/lib/event-bus'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const fetchCache = 'force-no-store'

const headers = {
  'Content-Type': 'text/event-stream',
  'Cache-Control': 'no-cache, no-transform',
  Connection: 'keep-alive',
}

export async function GET(request: Request) {
  const acceptHeader = request.headers.get('accept') ?? ''
  if (!acceptHeader.includes('text/event-stream')) {
    return new NextResponse('OK', {
      status: 200,
      headers: { 'Content-Type': 'text/plain' },
    })
  }

  const stream = new ReadableStream({
    start(controller) {
      const sendEvent = (event: TicketStreamEvent) => {
        const payload = `event: ${event.type}\ndata: ${JSON.stringify(event.ticket)}\n\n`
        controller.enqueue(new TextEncoder().encode(payload))
      }

      const unsubscribe = onTicketEvent(sendEvent)

      const interval = setInterval(() => {
        controller.enqueue(new TextEncoder().encode('event: ping\ndata: {}\n\n'))
      }, 15000)

      controller.close = () => {
        clearInterval(interval)
        unsubscribe()
      }
    },
  })

  return new NextResponse(stream, { status: 200, headers })
}
