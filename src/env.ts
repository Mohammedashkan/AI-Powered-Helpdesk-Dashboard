/**
 * Centralised, typed access to environment variables.
 *
 * Next.js exposes `process.env.NEXT_PUBLIC_*` to the client; anything else is
 * server-only. Co-locating the parsing here means every module reads from one
 * validated source of truth, and the `@/lib/env` import won't accidentally
 * leak server secrets to the bundle.
 */

type AppEnv = 'mock' | 'aws'
type AiProvider = 'mock' | 'bedrock' | 'openai'

function str(value: string | undefined, fallback = ''): string {
  return (value ?? fallback).trim()
}

function bool(value: string | undefined, fallback = false): boolean {
  if (value == null) return fallback
  return ['1', 'true', 'yes'].includes(value.toLowerCase())
}

export const env = {
  appEnv: str(process.env.NEXT_PUBLIC_APP_ENV, 'mock') as AppEnv,
  isMock: process.env.NEXT_PUBLIC_APP_ENV !== 'aws',

  apiBaseUrl: str(process.env.NEXT_PUBLIC_API_BASE_URL),

  cognito: {
    userPoolId: str(process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID),
    clientId: str(process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID),
    region: str(process.env.NEXT_PUBLIC_COGNITO_REGION, 'us-east-1'),
    enabled:
      bool(process.env.NEXT_PUBLIC_COGNITO_ENABLED) ||
      (!!process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID &&
        !!process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID),
  },

  ai: {
    provider: str(process.env.AI_PROVIDER, 'mock') as AiProvider,
    bedrockRegion: str(process.env.AWS_BEDROCK_REGION, 'us-east-1'),
    bedrockModelId: str(
      process.env.BEDROCK_MODEL_ID,
      'anthropic.claude-3-haiku-20240307-v1:0',
    ),
    embeddingsModelId: str(
      process.env.EMBEDDINGS_MODEL_ID,
      'amazon.titan-embed-text-v2:0',
    ),
    openAiBase: str(process.env.OPENAI_API_BASE),
    openAiKey: str(process.env.OPENAI_API_KEY),
    /** When true (provider === 'mock' or no creds) AI runs offline. */
    isOffline(): boolean {
      return this.provider === 'mock' || !this.openAiKey
    },
  },

  awsRegion: str(process.env.AWS_REGION, 'us-east-1'),
  dynamoDbTableName: str(process.env.DYNAMODB_TABLE_NAME, 'helix-helpdesk-store'),

  mockAuthSecret: str(
    process.env.MOCK_AUTH_SECRET,
    'dev-only-change-me-please-32+chars-long',
  ),
  logLevel: str(process.env.LOG_LEVEL, 'info') as
    | 'debug'
    | 'info'
    | 'warn'
    | 'error',
  sentryDsn: str(process.env.NEXT_PUBLIC_SENTRY_DSN),
} as const
