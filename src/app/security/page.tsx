'use client'

import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { fetchSecurityEvents } from '@/lib/helpdesk'

export default function SecurityPage() {
  const eventsQuery = useQuery({
    queryKey: ['security-events'],
    queryFn: fetchSecurityEvents,
    refetchInterval: 30000,
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Security</h1>
        <p className="text-sm text-muted-foreground">Monitor login anomalies and risk events from AI-based detection.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {eventsQuery.isLoading ? (
          <p>Loading security events…</p>
        ) : eventsQuery.error ? (
          <p className="text-destructive">Unable to load security events.</p>
        ) : (
          eventsQuery.data?.map((event) => (
            <Card key={event.id}>
              <CardHeader>
                <CardTitle>{event.type.replace(/_/g, ' ')}</CardTitle>
                <CardDescription>{event.userEmail}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2 text-sm text-muted-foreground">
                  <p>Severity: {event.severity}</p>
                  <p>Location: {event.city}, {event.country}</p>
                  <p>IP: {event.ipAddress}</p>
                  <p>Anomaly score: {event.anomalyScore.toFixed(2)}</p>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
