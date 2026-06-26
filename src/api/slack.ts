import { env } from '../config/env';
import { getMockSlackMessages } from '../mocks';
import type { SlackMessage } from '../types';

export async function fetchSlackMessages(accountName: string): Promise<SlackMessage[]> {
  if (!env.flags.useRealSlack) {
    await new Promise(r => setTimeout(r, 300));
    return getMockSlackMessages(accountName);
  }

  try {
    const res = await fetch(
      `https://slack.com/api/search.messages?query=${encodeURIComponent(accountName)}&count=5`,
      { headers: { Authorization: `Bearer ${env.slack.botToken}` } }
    );
    const data = await res.json();
    return (data.messages?.matches ?? []).map((m: { iid: string; text: string; username: string; ts: string; channel: { name: string }; permalink: string }) => ({
      id: m.iid,
      text: m.text,
      user: m.username,
      timestamp: m.ts,
      channel: m.channel?.name ?? '',
      permalink: m.permalink,
    }));
  } catch {
    return [];
  }
}
