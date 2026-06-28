import {
  LayoutDashboard,
  Ticket,
  BookOpen,
  ShieldAlert,
  Users,
  type LucideIcon,
} from 'lucide-react'

/**
 * String → icon resolver. Keeps nav config in a plain object while letting
 * the sidebar render the right component without a dynamic import map.
 */
const ICONS: Record<string, LucideIcon> = {
  LayoutDashboard,
  Ticket,
  BookOpen,
  ShieldAlert,
  Users,
}

export function NavIcon({
  name,
  className,
}: {
  name: string
  className?: string
}) {
  const Icon = ICONS[name] ?? LayoutDashboard
  return <Icon className={className} aria-hidden />
}
