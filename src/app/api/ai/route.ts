import { NextResponse } from 'next/server'
import { callAiHelpdesk } from '@/lib/ai'
import { BadRequestError, serialiseError } from '@/lib/errors'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const description = body?.description?.toString().trim() || ''
    if (!description) throw BadRequestError('Missing ticket description')

    const insight = await callAiHelpdesk(description)
    return NextResponse.json(insight)
  } catch (error: unknown) {
    const err = serialiseError(error)
    return NextResponse.json({ error: err }, { status: err.status })
  }
}
