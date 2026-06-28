import { NextResponse } from 'next/server'
import { mockSecurityEvents } from '@/lib/mock-data'

export async function GET() {
  return NextResponse.json(mockSecurityEvents)
}
