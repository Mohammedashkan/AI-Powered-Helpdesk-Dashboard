import { NextResponse } from 'next/server'
import { mockKbDocuments } from '@/lib/mock-data'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const query = url.searchParams.get('query')?.trim().toLowerCase() || ''

  const docs = mockKbDocuments.filter((doc) => {
    if (!query) return true
    return [doc.title, doc.excerpt, doc.body, ...doc.tags].some((field) =>
      field.toLowerCase().includes(query),
    )
  })

  return NextResponse.json(docs.slice(0, 12))
}
