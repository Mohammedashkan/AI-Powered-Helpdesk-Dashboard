import type {
  AiInsight,
  KbDocument,
  SecurityEvent,
  Ticket,
  TicketPriority,
  User,
} from '@/types'

export async function createTicket(
  ticket: Omit<Ticket, 'id' | 'reference' | 'createdAt' | 'updatedAt' | 'commentCount'> & {
    ai?: AiInsight | null
  },
) {
  return await fetch('/api/tickets', {
    method: 'POST',
    body: JSON.stringify(ticket),
  }).then((res) => res.json() as Promise<Ticket>)
}

export async function fetchTickets() {
  return await fetch('/api/tickets').then((res) => res.json() as Promise<Ticket[]>)
}

export async function fetchKbDocuments(query: string) {
  return await fetch(`/api/knowledge?query=${encodeURIComponent(query)}`).then((res) => res.json() as Promise<KbDocument[]>)
}

export async function fetchSecurityEvents() {
  return await fetch('/api/security').then((res) => res.json() as Promise<SecurityEvent[]>)
}

export async function fetchAgents() {
  return await fetch('/api/agents').then((res) => res.json() as Promise<User[]>)
}

export function generateSummary(description: string): AiInsight {
  const sentiment = description.match(/(angry|frustrated|urgent|not working|broken)/i)
    ? 'negative'
    : 'neutral'

  return {
    summary: description.slice(0, 140),
    confidence: 0.7,
    suggestedSteps: [
      'Confirm the user is signed in with the correct account.',
      'Ask for a screenshot of the error and any recent changes.',
      'Offer a password reset if authentication is failing.',
    ],
    sentiment,
    sentimentScore: sentiment === 'negative' ? -0.6 : 0.1,
    suggestedCategory: 'technical',
    relatedDocIds: [],
    generatedAt: new Date().toISOString(),
  }
}

export function computeSlaDueAt(priority: TicketPriority, createdAt: string) {
  const hours = priority === 'urgent' ? 2 : priority === 'high' ? 8 : priority === 'medium' ? 24 : 72
  return new Date(Date.parse(createdAt) + hours * 60 * 60 * 1000).toISOString()
}
