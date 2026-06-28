import { NextResponse } from 'next/server'
import { emitTicketEvent } from '@/lib/event-bus'
import { BadRequestError, serialiseError } from '@/lib/errors'
import { getTickets, saveTicket } from '@/lib/db'
import { mockTickets } from '@/lib/mock-data'
import { callAiHelpdesk } from '@/lib/ai'
import type { Ticket } from '@/types'

let tickets = [...mockTickets]

export async function GET() {
  if (process.env.NEXT_PUBLIC_APP_ENV === 'aws') {
    const storedTickets = await getTickets()
    return NextResponse.json(storedTickets)
  }

  return NextResponse.json(tickets)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    if (!body.subject || !body.description || !body.priority || !body.category) {
      throw BadRequestError('Missing required fields')
    }

    const aiInsight = await callAiHelpdesk(body.description)

    const now = new Date().toISOString()
    const newTicket: Ticket = {
      id: `ticket_${tickets.length + 1}`,
      reference: `HD-${1000 + tickets.length + 1}`,
      subject: body.subject,
      description: body.description,
      status: 'open',
      priority: body.priority,
      category: body.category,
      channel: body.channel ?? 'web',
      requesterId: body.requesterId ?? 'user_2',
      assigneeId: null,
      team: body.team ?? null,
      tags: body.tags ?? [],
      attachments: [],
      createdAt: now,
      updatedAt: now,
      slaDueAt: new Date(new Date().getTime() + 24 * 60 * 60 * 1000).toISOString(),
      commentCount: 0,
      ai: aiInsight ?? undefined,
    }

    tickets = [newTicket, ...tickets]
    await saveTicket(newTicket)
    emitTicketEvent({ type: 'ticket.created', ticket: newTicket })
    return NextResponse.json(newTicket, { status: 201 })
  } catch (error: unknown) {
    const err = serialiseError(error)
    return NextResponse.json({ error: err }, { status: err.status })
  }
}
