import { env } from '../config/env';
import { MOCK_ACCOUNTS } from '../mocks';
import type { Account } from '../types';

export async function fetchAccounts(): Promise<{ full: Account[]; hot: Account[] }> {
  if (!env.flags.useRealSheets) {
    await new Promise(r => setTimeout(r, 600));
    const full = MOCK_ACCOUNTS;
    const hot = full.filter(a => a.worth === 'High Potential');
    return { full, hot };
  }

  const res = await fetch(env.sheets.appsScriptUrl);
  if (!res.ok) throw new Error(`Sheets fetch failed: ${res.status}`);
  const json = await res.json();
  const full = parseRows(json.full ?? []);
  const hot = full.filter(a => a.worth === 'High Potential');
  return { full, hot };
}

function parseRows(rows: string[][]): Account[] {
  if (!rows.length) return [];
  const headerIdx = rows.findIndex(r => r.some(c => String(c).trim() === 'Account Name'));
  if (headerIdx === -1) return [];
  const headers = rows[headerIdx].map(h => String(h).trim());
  return rows.slice(headerIdx + 1).map((row, i) => {
    const obj: Record<string, string> = {};
    headers.forEach((h, idx) => { if (h) obj[h] = String(row[idx] ?? '').trim(); });
    return {
      id: `sheet-${i}`,
      name: obj['Account Name'] ?? '',
      tier: (obj['APM Account Priority'] ?? '') as Account['tier'],
      worth: (obj['Account Worth'] ?? '') as Account['worth'],
      solution: obj['Current Solution'] ?? '',
      units: obj['Total Units Managed'] ?? '',
      state: obj['Billing State/Province'] ?? '',
      owner: obj['Account Owner'] ?? '',
      notes: obj['Notes'] ?? '',
    };
  }).filter(a => a.name && a.name !== '[not provided]');
}
