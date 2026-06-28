import { env } from '@/env'

const apiBase = env.apiBaseUrl || ''

export async function apiFetch<T>(path: string, init: RequestInit = {}) {
  const url = apiBase ? `${apiBase.replace(/\/$/, '')}${path}` : path
  const res = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init.headers ?? {}),
    },
  })

  if (!res.ok) {
    const body = await res.text()
    throw new Error(`API request failed: ${res.status} ${body}`)
  }

  return (await res.json()) as T
}

export function createApiUrl(path: string): string {
  return apiBase ? `${apiBase.replace(/\/$/, '')}${path}` : path
}
