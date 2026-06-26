import { useAccounts } from '../../hooks/useAccounts';
import { usePipelineStore } from '../../store/pipelineStore';
import { AccountRow } from './AccountRow';
import { SearchInput } from '../ui/SearchInput';
import type { TierFilter } from '../../types';
import { Loader2 } from 'lucide-react';

const TIERS: TierFilter[] = ['All', 'Tier 1', 'Tier 2', 'Tier 3', 'Tier 4', 'Tier 5+'];
const TIER_LABELS: Record<TierFilter, string> = {
  All: 'All', 'Tier 1': 'T1', 'Tier 2': 'T2', 'Tier 3': 'T3', 'Tier 4': 'T4', 'Tier 5+': 'T5+',
};

export function AccountList() {
  const { filtered, isLoading } = useAccounts();
  const { search, setSearch, tierFilter, setTierFilter, selectedAccount, setSelectedAccount } = usePipelineStore();

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white border-r border-gray-200">
      <div className="p-3 border-b border-gray-100 flex flex-col gap-2">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
          {filtered.length} Account{filtered.length !== 1 ? 's' : ''}
        </p>
        <SearchInput value={search} onChange={setSearch} placeholder="Search name, rep, solution, state…" />
        <div className="flex gap-1.5 flex-wrap">
          {TIERS.map(t => (
            <button
              key={t}
              onClick={() => setTierFilter(t)}
              className={`px-2.5 py-1 rounded-full border text-xs font-medium transition-all ${
                tierFilter === t
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'
              }`}
            >
              {TIER_LABELS[t]}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="flex items-center justify-center h-full gap-2 text-gray-400">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span className="text-sm">Loading accounts…</span>
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center text-gray-400 text-sm p-6">No accounts found</p>
        ) : (
          filtered.map(a => (
            <AccountRow
              key={a.id}
              account={a}
              isSelected={selectedAccount?.id === a.id}
              onSelect={setSelectedAccount}
            />
          ))
        )}
      </div>
    </div>
  );
}
