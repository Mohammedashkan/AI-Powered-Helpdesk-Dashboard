/**
 * Typed error hierarchy used across API routes & services.
 *
 * Each error carries an HTTP-ish `status` so route handlers can map them to
 * responses without inspecting `instanceof` chains everywhere.
 */
export class AppError extends Error {
  readonly status: number
  readonly code: string
  readonly details?: Record<string, unknown>

  constructor(
    message: string,
    opts: { status?: number; code?: string; details?: Record<string, unknown>; cause?: unknown } = {},
  ) {
    super(message)
    this.name = this.constructor.name
    this.status = opts.status ?? 500
    this.code = opts.code ?? 'INTERNAL_ERROR'
    this.details = opts.details
    if (opts.cause !== undefined) (this as any).cause = opts.cause
  }
}

export const BadRequestError = (message: string, details?: Record<string, unknown>) =>
  new AppError(message, { status: 400, code: 'BAD_REQUEST', details })

export const UnauthorizedError = (message = 'Unauthorized') =>
  new AppError(message, { status: 401, code: 'UNAUTHORIZED' })

export const ForbiddenError = (message = 'Forbidden') =>
  new AppError(message, { status: 403, code: 'FORBIDDEN' })

export const NotFoundError = (resource = 'Resource') =>
  new AppError(`${resource} not found`, { status: 404, code: 'NOT_FOUND' })

export const ConflictError = (message: string) =>
  new AppError(message, { status: 409, code: 'CONFLICT' })

export const RateLimitError = (message = 'Too many requests') =>
  new AppError(message, { status: 429, code: 'RATE_LIMITED' })

/** Convert any thrown value into a serialisable JSON-friendly object. */
export function serialiseError(err: unknown): {
  message: string
  code: string
  status: number
  details?: Record<string, unknown>
} {
  if (err instanceof AppError) {
    return {
      message: err.message,
      code: err.code,
      status: err.status,
      details: err.details,
    }
  }
  const message = err instanceof Error ? err.message : 'Unexpected error'
  return { message, code: 'INTERNAL_ERROR', status: 500 }
}
