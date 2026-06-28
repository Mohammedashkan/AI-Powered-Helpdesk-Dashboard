/**
 * Domain model — single source of truth for the helpdesk entities.
 * These types are shared between the API layer, the client, and the seed data.
 */

export type ISODate = string // ISO 8601, e.g. 2026-06-27T09:41:00.000Z

export type UserRole = 'admin' | 'agent' | 'customer'

export type TicketStatus =
  | 'open'
  | 'in_progress'
  | 'waiting_on_customer'
  | 'resolved'
  | 'closed'

export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent'

export type TicketCategory =
  | 'technical'
  | 'billing'
  | 'account'
  | 'bug'
  | 'feature_request'
  | 'general'

export type SentimentLabel = 'positive' | 'neutral' | 'negative'

export type Channel = 'email' | 'web' | 'chat' | 'phone' | 'api'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatarUrl?: string
  team?: string
  /** Agent performance metrics (agents/admins only). */
  metrics?: AgentMetrics
  createdAt: ISODate
}

export interface AgentMetrics {
  assigned: number
  resolved: number
  avgResolutionHours: number
  avgCsat: number // 0..5
  slaCompliancePct: number // 0..100
  firstResponseMins: number
}

export interface Attachment {
  id: string
  filename: string
  sizeBytes: number
  contentType: string
  url: string
}

export interface Comment {
  id: string
  ticketId: string
  authorId: string
  body: string
  /** True for internal agent notes, false for customer-visible replies. */
  internal: boolean
  createdAt: ISODate
}

export interface TicketEvent {
  id: string
  ticketId: string
  type:
    | 'created'
    | 'status_changed'
    | 'priority_changed'
    | 'assigned'
    | 'commented'
    | 'sla_breached'
    | 'merged'
  authorId: string
  message: string
  meta?: Record<string, unknown>
  createdAt: ISODate
}

export interface AiInsight {
  /** Detected summary (AI-generated). */
  summary: string
  /** Confidence 0..1 of the summary/suggestions. */
  confidence: number
  /** Suggested troubleshooting steps. */
  suggestedSteps: string[]
  /** Sentiment of the customer's message. */
  sentiment: SentimentLabel
  /** Sentiment score -1..1. */
  sentimentScore: number
  /** Suggested category, if any. */
  suggestedCategory?: TicketCategory
  /** Knowledge-base doc ids the RAG step surfaced as relevant. */
  relatedDocIds: string[]
  generatedAt: ISODate
}

export interface Ticket {
  id: string
  reference: string // human-friendly, e.g. HD-1042
  subject: string
  description: string
  status: TicketStatus
  priority: TicketPriority
  category: TicketCategory
  channel: Channel
  requesterId: string // customer
  assigneeId: string | null // agent
  team: string | null
  tags: string[]
  attachments: Attachment[]
  /** ISO timestamps for SLA tracking. */
  createdAt: ISODate
  updatedAt: ISODate
  firstResponseAt?: ISODate
  resolvedAt?: ISODate
  /** SLA target in business hours for the priority. */
  slaDueAt: ISODate
  /** Populated on demand by the AI service. */
  ai?: AiInsight
  /** Denormalised counters for fast list rendering. */
  commentCount: number
  csat?: number // 0..5, set on resolution
}

export interface KbDocument {
  id: string
  title: string
  slug: string
  excerpt: string
  body: string
  category: TicketCategory | 'policy'
  tags: string[]
  updatedAt: ISODate
  /** Pre-computed embedding vector used by the offline RAG search. */
  embedding?: number[]
  viewCount: number
  helpfulCount: number
}

export interface SecurityEvent {
  id: string
  userId: string | null
  userEmail: string
  type:
    | 'login_success'
    | 'login_failed'
    | 'login_from_new_geo'
    | 'impossible_travel'
    | 'brute_force_suspected'
    | 'suspicious_user_agent'
    | 'mfa_challenge'
  severity: 'info' | 'low' | 'medium' | 'high' | 'critical'
  ipAddress: string
  country: string
  city?: string
  userAgent: string
  success: boolean
  timestamp: ISODate
  /** 0..1 anomaly score from the detector. */
  anomalyScore: number
  meta?: Record<string, unknown>
}

export interface KpiSnapshot {
  totalOpen: number
  totalResolved: number
  slaCompliancePct: number
  avgFirstResponseMins: number
  avgResolutionHours: number
  csat: number
  backlog: number
  /** Change vs. previous period, -1..∞. */
  deltas: Partial<Record<keyof Omit<KpiSnapshot, 'deltas'>, number>>
}

export interface TicketTrendPoint {
  date: ISODate
  created: number
  resolved: number
}

export interface AuthSession {
  user: User
  token: string
  expiresAt: ISODate
}
