import type { GongCall } from '../types';

export function getMockGongCalls(accountName: string): GongCall[] {
  return [
    {
      id: `gong-${accountName}-1`,
      title: `Discovery Call — ${accountName}`,
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 1847,
      summary: `Rep connected with the PM at ${accountName}. Key pain points surfaced: manual reporting taking 4+ hours per month, difficulty reconciling owner statements, and frustration with their current solution's support. Prospect expressed interest in AppFolio's owner portal and AI maintenance features. Decision maker not on the call — need to involve them on next touch.`,
      nextSteps: [
        'Send custom ROI calculator showing time savings on reporting',
        'Schedule demo with decision maker included',
        'Share AppFolio vs current solution comparison one-pager',
      ],
      keyMoments: [
        '4:23 — Prospect mentioned spending hours on manual reconciliation',
        '12:47 — Strong positive reaction to AI maintenance demo',
        '19:05 — Price concern raised, overcome with ROI framing',
      ],
    },
    {
      id: `gong-${accountName}-2`,
      title: `Follow-up — ${accountName}`,
      date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 923,
      summary: `Short follow-up call. Prospect had reviewed the comparison doc. Main remaining concern is data migration complexity. Rep addressed with migration support team overview. Prospect agreed to include their accountant on the next call.`,
      nextSteps: [
        'Loop in migration specialist for next call',
        'Send case study from similar-sized property manager',
      ],
      keyMoments: [
        '2:10 — Migration concern raised',
        '7:34 — Agreed to include accountant next time',
      ],
    },
  ];
}
