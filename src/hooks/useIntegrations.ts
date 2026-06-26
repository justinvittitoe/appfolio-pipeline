import { useEffect, useState } from 'react';
import { fetchGongCalls } from '../api/gong';
import { fetchSlackMessages } from '../api/slack';
import { fetchSFAccount } from '../api/salesforce';
import type { IntegrationData } from '../types';

export function useIntegrations(accountName: string | null): IntegrationData {
  const [data, setData] = useState<IntegrationData>({
    gongCalls: [],
    slackMessages: [],
    sfAccount: null,
    isLoading: false,
    error: null,
  });

  useEffect(() => {
    if (!accountName) {
      setData({ gongCalls: [], slackMessages: [], sfAccount: null, isLoading: false, error: null });
      return;
    }

    setData(d => ({ ...d, isLoading: true, error: null }));

    Promise.all([
      fetchGongCalls(accountName),
      fetchSlackMessages(accountName),
      fetchSFAccount(accountName),
    ])
      .then(([gongCalls, slackMessages, sfAccount]) => {
        setData({ gongCalls, slackMessages, sfAccount, isLoading: false, error: null });
      })
      .catch(e => {
        setData(d => ({ ...d, isLoading: false, error: e.message }));
      });
  }, [accountName]);

  return data;
}
