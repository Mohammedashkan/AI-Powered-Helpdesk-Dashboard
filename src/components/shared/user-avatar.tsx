import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { initials } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { User } from '@/types'

const GRADIENTS = [
  'from-blue-500 to-indigo-500',
  'from-emerald-500 to-teal-500',
  'from-amber-500 to-orange-500',
  'from-pink-500 to-rose-500',
  'from-violet-500 to-purple-500',
  'from-cyan-500 to-sky-500',
]

export function UserAvatar({
  user,
  size = 'md',
  className,
}: {
  user: Pick<User, 'name' | 'avatarUrl' | 'id'>
  size?: 'xs' | 'sm' | 'md' | 'lg'
  className?: string
}) {
  const sizes = {
    xs: 'h-6 w-6 text-[10px]',
    sm: 'h-7 w-7 text-[11px]',
    md: 'h-9 w-9 text-xs',
    lg: 'h-12 w-12 text-sm',
  }
  const hash = user.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0)
  const gradient = GRADIENTS[hash % GRADIENTS.length]

  return (
    <Avatar className={cn(sizes[size], className)}>
      {user.avatarUrl ? (
        <AvatarImage src={user.avatarUrl} alt={user.name} />
      ) : null}
      <AvatarFallback
        className={cn(
          'bg-gradient-to-br font-semibold text-white',
          gradient,
        )}
      >
        {initials(user.name)}
      </AvatarFallback>
    </Avatar>
  )
}
