'use client'

import * as React from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { createTicket, computeSlaDueAt } from '@/lib/helpdesk'
import type { TicketCategory, TicketPriority } from '@/types'

const ticketSchema = z.object({
  subject: z.string().min(5),
  description: z.string().min(10),
  category: z.enum(['technical', 'billing', 'account', 'bug', 'feature_request', 'general']),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
})

type TicketFormValues = z.infer<typeof ticketSchema>

export function TicketCreator() {
  const queryClient = useQueryClient()
  const [aiInsight, setAiInsight] = React.useState<string | null>(null)
  const [controller, setController] = React.useState<AbortController | null>(null)

  const { register, handleSubmit, setValue, watch } = useForm<TicketFormValues>({
    resolver: zodResolver(ticketSchema),
    defaultValues: {
      category: 'technical',
      priority: 'medium',
      subject: '',
      description: '',
    },
  })

  const aiMutation = useMutation({
    mutationFn: async (description: string) => {
      controller?.abort()
      const newController = new AbortController()
      setController(newController)
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description }),
        signal: newController.signal,
      })
      const data = await res.json()
      return data
    },
    onSuccess: (data) => {
      if (!data?.error) {
        setAiInsight(`Suggested steps: ${data.suggestedSteps?.join(' · ') ?? 'None'}`)
      }
    },
  })

  const ticketMutation = useMutation({
    mutationFn: createTicket,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] })
    },
  })

  const description = watch('description')

  React.useEffect(() => {
    if (description.length > 20) {
      aiMutation.mutate(description)
    }
  }, [description, aiMutation])

  async function onSubmit(values: TicketFormValues) {
    await ticketMutation.mutateAsync({
      ...values,
      status: 'open',
      assigneeId: null,
      attachments: [],
      slaDueAt: computeSlaDueAt(values.priority, new Date().toISOString()),
      channel: 'web',
      requesterId: 'user_2',
      team: 'Enterprise Support',
      tags: values.subject.split(' ').slice(0, 4),
    })
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6 space-y-6">
      <div className="space-y-2">
        <p className="text-xl font-semibold">Create ticket</p>
        <p className="text-sm text-muted-foreground">AI ticket assistant will suggest troubleshooting while you type.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm font-medium text-muted-foreground" htmlFor="subject">
              Subject
            </label>
            <Input id="subject" {...register('subject')} />
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground" htmlFor="category">
              Category
            </label>
            <Select defaultValue="technical" onValueChange={(value) => setValue('category', value as TicketCategory)}>
              <SelectTrigger id="category">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="technical">Technical</SelectItem>
                <SelectItem value="billing">Billing</SelectItem>
                <SelectItem value="account">Account</SelectItem>
                <SelectItem value="bug">Bug</SelectItem>
                <SelectItem value="feature_request">Feature Request</SelectItem>
                <SelectItem value="general">General</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm font-medium text-muted-foreground" htmlFor="priority">
              Priority
            </label>
            <Select defaultValue="medium" onValueChange={(value) => setValue('priority', value as TicketPriority)}>
              <SelectTrigger id="priority">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-muted-foreground" htmlFor="description">
            Description
          </label>
          <Textarea id="description" rows={5} {...register('description')} />
        </div>

        {aiInsight ? (
          <div className="rounded-xl border border-border bg-background p-4 text-sm text-muted-foreground">
            <p className="font-medium">AI suggestion</p>
            <p className="mt-2">{aiInsight}</p>
          </div>
        ) : null}

        <div className="flex items-center justify-between gap-4">
          <Button type="submit" disabled={ticketMutation.isPending}>
            {ticketMutation.isPending ? 'Creating…' : 'Create ticket'}
          </Button>
          <p className="text-sm text-muted-foreground">
            SLA due: {computeSlaDueAt(watch('priority'), new Date().toISOString()).slice(0, 16)}
          </p>
        </div>
      </form>
    </div>
  )
}
