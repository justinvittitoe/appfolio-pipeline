import type { SlackMessage } from '../types';

export function getMockSlackMessages(accountName: string): SlackMessage[] {
  return [
    {
      id: `slack-1-${accountName}`,
      text: `Just got off a great call with ${accountName} — they are VERY frustrated with their current solution and asked us to send a full demo proposal. This one could close this week if we move fast.`,
      user: 'Cory Dawson',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      channel: 'sales-pipeline',
    },
    {
      id: `slack-2-${accountName}`,
      text: `Update on ${accountName}: spoke with the PM today. The owner is the decision maker and is traveling until the 15th. Best window to call is mornings before 10am. She mentioned they've been burned by a bad onboarding before so trust is key.`,
      user: 'Riley Ator',
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      channel: 'sales-pipeline',
    },
    {
      id: `slack-3-${accountName}`,
      text: `Anyone have competitive intel on what ${accountName} is paying for their current solution? Trying to build a pricing comparison before my next call.`,
      user: 'Miles Reiten',
      timestamp: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
      channel: 'sales-team',
    },
  ];
}
