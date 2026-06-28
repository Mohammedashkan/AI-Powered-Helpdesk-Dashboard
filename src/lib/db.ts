import { DynamoDBClient } from '@aws-sdk/client-dynamodb'
import { DynamoDBDocumentClient, PutCommand, ScanCommand } from '@aws-sdk/lib-dynamodb'
import { env } from '@/env'
import { mockTickets } from '@/lib/mock-data'
import type { Ticket } from '@/types'

const dynamoClient = new DynamoDBClient({ region: env.awsRegion })
const docClient = DynamoDBDocumentClient.from(dynamoClient)
const tableName = env.dynamoDbTableName

function normalizeTicketItem(item: Record<string, unknown>): Ticket {
  const { PK, SK, ...ticket } = item
  return ticket as unknown as Ticket
}

export async function getTickets(): Promise<Ticket[]> {
  if (env.isMock) {
    return [...mockTickets]
  }

  const result = await docClient.send(
    new ScanCommand({
      TableName: tableName,
      Limit: 100,
    }),
  )

  return (result.Items ?? []).map((item) => normalizeTicketItem(item as Record<string, unknown>))
}

export async function saveTicket(ticket: Ticket): Promise<void> {
  if (env.isMock) {
    mockTickets.unshift(ticket)
    return
  }

  await docClient.send(
    new PutCommand({
      TableName: tableName,
      Item: {
        PK: 'TICKET',
        SK: ticket.id,
        ...ticket,
      },
    }),
  )
}
