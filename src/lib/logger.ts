/**
 * Tiny structured logger.
 *
 * In dev it pretty-prints; in prod it emits newline-delimited JSON so
 * CloudWatch Logs / Datadog can ingest it cheaply. We avoid a heavy
 * dependency because the surface area here is intentionally small.
 */
import { env } from '@/env'

type Level = 'debug' | 'info' | 'warn' | 'error'

const ORDER: Record<Level, number> = { debug: 10, info: 20, warn: 30, error: 40 }

const minLevel: Level =
  ORDER[env.logLevel] != null ? env.logLevel : 'info'

function emit(level: Level, message: string, meta?: Record<string, unknown>) {
  if (ORDER[level] < ORDER[minLevel]) return

  const base = {
    level,
    message,
    timestamp: new Date().toISOString(),
    ...meta,
  }

  if (process.env.NODE_ENV === 'production') {
    // ndjson — one log event per line for machine ingestion.
    const fn = level === 'error' ? console.error : console.log
    fn(JSON.stringify(base))
  } else {
    const fn =
      level === 'error'
        ? console.error
        : level === 'warn'
          ? console.warn
          : console.log
    fn(`[${level.toUpperCase()}] ${message}`, meta ?? '')
  }
}

export const logger = {
  debug: (msg: string, meta?: Record<string, unknown>) =>
    emit('debug', msg, meta),
  info: (msg: string, meta?: Record<string, unknown>) =>
    emit('info', msg, meta),
  warn: (msg: string, meta?: Record<string, unknown>) =>
    emit('warn', msg, meta),
  error: (msg: string, meta?: Record<string, unknown>) =>
    emit('error', msg, meta),
} as const
