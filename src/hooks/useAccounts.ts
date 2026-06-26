import { useQuery } from '@tanstack/react-query';
import { fetchAccounts } from '../api/sheets';
import { usePipelineStore } from '../store/pipelineStore';
import { getTierNumber } from '../utils/tierHelpers';
import type { Account } from '../types';

export function useAccounts() {
  const { setAccounts, accounts, hotAccounts, tab, tierFilter, search } = usePipelineStore();

  const { isLoading, error } = useQuery({
    queryKey: ['accounts'],
    queryFn: async () => {
      const data = await fetchAccounts();
      setAccounts(data.full, data.hot);
      return data;
    },
    staleTime: 5 * 60 * 1000,
  });

  const list: Account[] = tab === 'hot' ? hotAccounts : accounts;

  const filtered = list.filter((a) => {
    const tierOk =
      tierFilter === 'All' ||
      (tierFilter === 'Tier 5+' ? getTierNumber(a.tier) >= 5 : a.tier === tierFilter);
    const q = search.toLowerCase();
    const searchOk = !q || [a.name, a.owner, a.solution, a.state, a.worth, a.tier]
      .some(v => v.toLowerCase().includes(q));
    return tierOk && searchOk;
  });

  return { filtered, total: list.length, isLoading, error };
}
