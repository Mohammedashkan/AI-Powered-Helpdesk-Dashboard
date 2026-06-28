'use client'

import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { fetchAgents } from '@/lib/helpdesk'
import { UserAvatar } from '@/components/shared/user-avatar'
import type { User } from '@/types'

export default function AgentsPage() {
  const agentsQuery = useQuery<User[]>({
    queryKey: ['agents'],
    queryFn: fetchAgents,
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Agents</h1>
        <p className="text-sm text-muted-foreground">Review your support team and their active metrics.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {agentsQuery.isLoading ? (
          <p>Loading agents…</p>
        ) : agentsQuery.error ? (
          <p className="text-destructive">Unable to load agents.</p>
        ) : (
          agentsQuery.data?.map((agent) => (
            <Card key={agent.id}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <UserAvatar user={agent} />
                  <div>
                    <CardTitle>{agent.name}</CardTitle>
                    <CardDescription>{agent.email}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2 text-sm text-muted-foreground">
                  <p>Assigned tickets: {agent.metrics?.assigned ?? '—'}</p>
                  <p>Resolved: {agent.metrics?.resolved ?? '—'}</p>
                  <p>CSAT: {agent.metrics?.avgCsat ?? '—'} / 5</p>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
