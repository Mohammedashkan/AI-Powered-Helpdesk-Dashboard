import { Badge } from '@/components/ui/badge'
import {
  PRIORITY_META,
  STATUS_META,
  SENTIMENT_META,
  CATEGORY_META,
} from '@/lib/constants'
import type {
  TicketPriority,
  TicketStatus,
  SentimentLabel,
  TicketCategory,
} from '@/types'

export function StatusBadge({ status }: { status: TicketStatus }) {
  const meta = STATUS_META[status]
  return (
    <Badge variant="outline" className={meta.badge}>
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} aria-hidden />
      {meta.label}
    </Badge>
  )
}

export function PriorityBadge({ priority }: { priority: TicketPriority }) {
  const meta = PRIORITY_META[priority]
  return (
    <Badge variant="outline" className={meta.badge}>
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} aria-hidden />
      {meta.label}
    </Badge>
  )
}

export function SentimentBadge({ sentiment }: { sentiment: SentimentLabel }) {
  const meta = SENTIMENT_META[sentiment]
  return (
    <Badge variant="outline" className={meta.badge}>
      <span aria-hidden>{meta.emoji}</span>
      {meta.label}
    </Badge>
  )
}

export function CategoryBadge({ category }: { category: TicketCategory }) {
  return (
    <Badge variant="outline" className="bg-muted/60 text-muted-foreground">
      {CATEGORY_META[category].label}
    </Badge>
  )
}
