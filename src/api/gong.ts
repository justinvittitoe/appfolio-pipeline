import { env } from '../config/env';
import { getMockGongCalls } from '../mocks';
import type { GongCall } from '../types';

export async function fetchGongCalls(accountName: string): Promise<GongCall[]> {
  if (!env.flags.useRealGong) {
    await new Promise(r => setTimeout(r, 500));
    return getMockGongCalls(accountName);
  }

  try {
    const auth = btoa(`${env.gong.accessKey}:${env.gong.secret}`);
    const res = await fetch(`${env.gong.baseUrl}/v2/calls?limit=10`, {
      headers: { Authorization: `Basic ${auth}` },
    });
    const data = await res.json();
    return (data.calls ?? [])
      .filter((c: { metaData: { title: string } }) =>
        c.metaData?.title?.toLowerCase().includes(accountName.toLowerCase())
      )
      .slice(0, 3)
      .map((c: { metaData: { id: string; title: string; started: string; duration: number }; content: { brief: string; nextSteps: string[] } }) => ({
        id: c.metaData.id,
        title: c.metaData.title,
        date: c.metaData.started,
        duration: c.metaData.duration,
        summary: c.content?.brief ?? '',
        nextSteps: c.content?.nextSteps ?? [],
        keyMoments: [],
      }));
  } catch {
    return [];
  }
}
