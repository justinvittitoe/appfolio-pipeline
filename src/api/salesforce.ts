import { env } from '../config/env';
import { getMockSFAccount } from '../mocks';
import type { SalesforceAccount } from '../types';

let cachedToken: string | null = null;

export async function fetchSFAccount(accountName: string): Promise<SalesforceAccount | null> {
  if (!env.flags.useRealSalesforce) {
    await new Promise(r => setTimeout(r, 400));
    return getMockSFAccount(accountName);
  }

  try {
    const token = await getSFToken();
    const query = encodeURIComponent(
      `SELECT Id, Name, Industry, AnnualRevenue, LastActivityDate FROM Account WHERE Name = '${accountName}' LIMIT 1`
    );
    const res = await fetch(`${env.salesforce.instanceUrl}/services/data/v58.0/query?q=${query}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    const record = data.records?.[0];
    if (!record) return null;
    return {
      id: record.Id,
      name: record.Name,
      industry: record.Industry,
      annualRevenue: record.AnnualRevenue,
      lastActivityDate: record.LastActivityDate,
    };
  } catch {
    return null;
  }
}

async function getSFToken(): Promise<string> {
  if (cachedToken) return cachedToken;
  const params = new URLSearchParams({
    grant_type: 'password',
    client_id: env.salesforce.clientId,
    client_secret: env.salesforce.clientSecret,
    username: env.salesforce.username,
    password: env.salesforce.password,
  });
  const res = await fetch(`${env.salesforce.instanceUrl}/services/oauth2/token`, {
    method: 'POST',
    body: params,
  });
  const data = await res.json();
  cachedToken = data.access_token;
  return cachedToken!;
}
