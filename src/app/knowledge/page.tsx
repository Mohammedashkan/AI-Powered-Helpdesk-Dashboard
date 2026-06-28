'use client'

import * as React from 'react'
import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { fetchKbDocuments } from '@/lib/helpdesk'
import { KbDocument } from '@/types'

export default function KnowledgePage() {
  const [query, setQuery] = React.useState('')
  const documentsQuery = useQuery({
    queryKey: ['kb', query],
    queryFn: () => fetchKbDocuments(query),
    enabled: query.length > 0,
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Knowledge Base</h1>
        <p className="text-sm text-muted-foreground">Search AI-powered docs and solutions for common IT issues.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Search documentation</CardTitle>
          <CardDescription>Type a problem and get relevant knowledge articles.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-[1fr_auto]">
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search KB articles, error messages, workflows..."
          />
          <Button onClick={() => documentsQuery.refetch()}>Search</Button>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {documentsQuery.isLoading ? (
          <p>Searching knowledge base...</p>
        ) : documentsQuery.error ? (
          <p className="text-destructive">Unable to fetch documents.</p>
        ) : (
          documentsQuery.data?.map((doc: KbDocument) => (
            <Card key={doc.id}>
              <CardHeader>
                <CardTitle>{doc.title}</CardTitle>
                <CardDescription>{doc.excerpt}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Category: {doc.category}</p>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">{doc.body}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
