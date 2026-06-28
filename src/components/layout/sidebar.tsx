'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LifeBuoy, X } from 'lucide-react'
import { NAV_ITEMS, APP_NAME } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { NavIcon } from '@/components/shared/icons'
import { Button } from '@/components/ui/button'

interface SidebarProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function Sidebar({ open, onOpenChange }: SidebarProps) {
  const pathname = usePathname()

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={() => onOpenChange(false)}
        aria-hidden
      />

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-sidebar text-sidebar-foreground transition-transform lg:static lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-5">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg shadow-primary/30">
              <LifeBuoy className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-sidebar-accent-foreground">
                {APP_NAME}
              </p>
              <p className="text-[11px] text-sidebar-foreground/60">
                Support Console
              </p>
            </div>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="text-sidebar-foreground hover:bg-sidebar-accent lg:hidden"
            onClick={() => onOpenChange(false)}
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3 scrollbar-thin">
          <p className="px-3 pb-2 pt-2 text-[11px] font-medium uppercase tracking-wider text-sidebar-foreground/40">
            Workspace
          </p>
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`)
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => onOpenChange(false)}
                className={cn(
                  'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-sm'
                    : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground',
                )}
              >
                <NavIcon
                  name={item.icon}
                  className={cn(
                    'h-4 w-4 shrink-0',
                    active ? 'text-primary' : 'text-sidebar-foreground/60 group-hover:text-sidebar-accent-foreground',
                  )}
                />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="border-t border-sidebar-border p-3">
          <div className="rounded-lg bg-sidebar-accent/50 p-3">
            <p className="text-xs font-medium text-sidebar-accent-foreground">
              AI Assistant active
            </p>
            <p className="mt-0.5 text-[11px] text-sidebar-foreground/50">
              Summaries, sentiment & RAG search running in {process.env.NEXT_PUBLIC_APP_ENV === 'aws' ? 'AWS' : 'offline'} mode.
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}
