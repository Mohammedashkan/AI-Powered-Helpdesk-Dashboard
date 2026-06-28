import type {
  TicketPriority,
  TicketStatus,
  TicketCategory,
  SentimentLabel,
  UserRole,
} from '@/types'

/** SLA targets in business hours, keyed by priority. */
export const SLA_TARGETS_HOURS: Record<TicketPriority, number> = {
  urgent: 2,
  high: 8,
  medium: 24,
  low: 72,
}

export const PRIORITY_ORDER: TicketPriority[] = ['urgent', 'high', 'medium', 'low']

export const STATUS_FLOW: Record<TicketStatus, TicketStatus[]> = {
  open: ['in_progress', 'waiting_on_customer', 'resolved', 'closed'],
  in_progress: ['waiting_on_customer', 'resolved', 'closed'],
  waiting_on_customer: ['in_progress', 'resolved', 'closed'],
  resolved: ['closed', 'open'],
  closed: ['open'],
}

export const PRIORITY_META: Record<
  TicketPriority,
  { label: string; badge: string; dot: string }
> = {
  urgent: { label: 'Urgent', badge: 'bg-destructive/10 text-destructive border-destructive/30', dot: 'bg-destructive' },
  high: { label: 'High', badge: 'bg-warning/10 text-warning border-warning/30', dot: 'bg-warning' },
  medium: { label: 'Medium', badge: 'bg-chart-6/10 text-chart-6 border-chart-6/30', dot: 'bg-chart-6' },
  low: { label: 'Low', badge: 'bg-muted text-muted-foreground border-border', dot: 'bg-muted-foreground' },
}

export const STATUS_META: Record<
  TicketStatus,
  { label: string; badge: string; dot: string }
> = {
  open: { label: 'Open', badge: 'bg-chart-6/10 text-chart-6 border-chart-6/30', dot: 'bg-chart-6' },
  in_progress: { label: 'In Progress', badge: 'bg-chart-1/10 text-chart-1 border-chart-1/30', dot: 'bg-chart-1' },
  waiting_on_customer: { label: 'Waiting', badge: 'bg-chart-3/10 text-chart-3 border-chart-3/30', dot: 'bg-chart-3' },
  resolved: { label: 'Resolved', badge: 'bg-success/10 text-success border-success/30', dot: 'bg-success' },
  closed: { label: 'Closed', badge: 'bg-muted text-muted-foreground border-border', dot: 'bg-muted-foreground' },
}

export const CATEGORY_META: Record<TicketCategory, { label: string }> = {
  technical: { label: 'Technical' },
  billing: { label: 'Billing' },
  account: { label: 'Account' },
  bug: { label: 'Bug' },
  feature_request: { label: 'Feature Request' },
  general: { label: 'General' },
}

export const SENTIMENT_META: Record<
  SentimentLabel,
  { label: string; badge: string; emoji: string }
> = {
  positive: { label: 'Positive', badge: 'bg-success/10 text-success border-success/30', emoji: '😊' },
  neutral: { label: 'Neutral', badge: 'bg-muted text-muted-foreground border-border', emoji: '😐' },
  negative: { label: 'Frustrated', badge: 'bg-destructive/10 text-destructive border-destructive/30', emoji: '😠' },
}

export const ROLE_META: Record<UserRole, { label: string; badge: string }> = {
  admin: { label: 'Admin', badge: 'bg-primary/10 text-primary border-primary/30' },
  agent: { label: 'Agent', badge: 'bg-chart-4/10 text-chart-4 border-chart-4/30' },
  customer: { label: 'Customer', badge: 'bg-muted text-muted-foreground border-border' },
}

export const NAV_ITEMS = [
  { href: '/dashboard', label: 'Overview', icon: 'LayoutDashboard' },
  { href: '/tickets', label: 'Tickets', icon: 'Ticket' },
  { href: '/knowledge', label: 'Knowledge Base', icon: 'BookOpen' },
  { href: '/security', label: 'Security', icon: 'ShieldAlert' },
  { href: '/agents', label: 'Agents', icon: 'Users' },
] as const

export const POLL_INTERVALS = {
  tickets: 15_000,
  security: 30_000,
  metrics: 60_000,
} as const

export const APP_NAME = 'Helix Helpdesk'
export const APP_TAGLINE = 'AI-Powered Enterprise Support'
