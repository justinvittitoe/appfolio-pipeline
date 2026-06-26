import type { SalesforceAccount } from '../types';

export function getMockSFAccount(accountName: string): SalesforceAccount {
  return {
    id: `sf-${accountName.replace(/\s/g, '-').toLowerCase()}`,
    name: accountName,
    industry: 'Real Estate',
    annualRevenue: 2400000,
    lastActivityDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    opportunity: {
      id: `opp-${accountName.replace(/\s/g, '-').toLowerCase()}`,
      name: `${accountName} — AppFolio RPM`,
      stage: 'Discovery',
      amount: 14400,
      closeDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      lastActivity: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      probability: 35,
    },
  };
}
