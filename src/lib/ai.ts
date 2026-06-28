import { HttpRequest } from '@aws-sdk/protocol-http'
import { SignatureV4 } from '@aws-sdk/signature-v4'
import { fromNodeProviderChain } from '@aws-sdk/credential-providers'
import { Sha256 } from '@aws-crypto/sha256-js'
import { env } from '@/env'
import type { AiInsight } from '@/types'

function generateSummary(description: string): AiInsight {
  const sentiment = description.match(/(angry|frustrated|urgent|not working|broken)/i)
    ? 'negative'
    : 'neutral'

  return {
    summary: description.slice(0, 140),
    confidence: 0.7,
    suggestedSteps: [
      'Confirm the user is signed in with the correct account.',
      'Ask for a screenshot of the error and any recent changes.',
      'Offer a password reset if authentication is failing.',
    ],
    sentiment,
    sentimentScore: sentiment === 'negative' ? -0.6 : 0.1,
    suggestedCategory: 'technical',
    relatedDocIds: [],
    generatedAt: new Date().toISOString(),
  }
}

async function callOpenAi(prompt: string): Promise<AiInsight> {
  const response = await fetch(`${env.ai.openAiBase || 'https://api.openai.com/v1'}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.ai.openAiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4.1-mini',
      messages: [
        {
          role: 'user',
          content:
            'Analyze the ticket description and return JSON with summary, sentiment, score, suggested steps, category and related docs.',
        },
        { role: 'user', content: prompt },
      ],
      max_tokens: 350,
    }),
  })

  const data = await response.json()
  const raw = data?.choices?.[0]?.message?.content ?? '{}'
  return JSON.parse(raw) as AiInsight
}

async function callBedrock(prompt: string): Promise<AiInsight> {
  const body = JSON.stringify({ inputText: prompt })
  const host = `bedrock.${env.ai.bedrockRegion}.amazonaws.com`
  const path = `/models/${encodeURIComponent(env.ai.bedrockModelId)}/invoke`
  const request = new HttpRequest({
    protocol: 'https:',
    hostname: host,
    method: 'POST',
    path,
    headers: {
      'content-type': 'application/json',
      host,
    },
    body,
  })

  const signer = new SignatureV4({
    credentials: fromNodeProviderChain(),
    region: env.ai.bedrockRegion,
    service: 'bedrock',
    sha256: Sha256,
  })

  const signedRequest = await signer.sign(request)
  const response = await fetch(`https://${host}${path}`, {
    method: 'POST',
    headers: signedRequest.headers,
    body,
  })

  const data = await response.json()
  const output =
    typeof data?.outputText === 'string'
      ? data.outputText
      : typeof data?.body?.outputText === 'string'
      ? data.body.outputText
      : JSON.stringify(data)

  try {
    return JSON.parse(output) as AiInsight
  } catch {
    return generateSummary(prompt)
  }
}

export async function callAiHelpdesk(prompt: string): Promise<AiInsight> {
  if (env.ai.provider === 'mock' || env.ai.isOffline()) {
    return generateSummary(prompt)
  }

  try {
    if (env.ai.provider === 'bedrock') {
      return await callBedrock(prompt)
    }

    return await callOpenAi(prompt)
  } catch (error) {
    return generateSummary(prompt)
  }
}
