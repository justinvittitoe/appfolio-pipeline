import clsx from 'clsx';
import type { Account } from '../../types';
import { TierBadge, WorthBadge } from '../ui/Badge';

interface AccountRowProps {
  account: Account;
  isSelected: boolean;
  onSelect: (a: Account) => void;
}

export function AccountRow({ account: a, isSelected, onSelect }: AccountRowProps) {
  return (
    <div
      onClick={() => onSelect(a)}
      className={clsx(
        'px-3 py-2.5 border-b border-gray-100 cursor-pointer transition-colors',
        isSelected ? 'bg-gray-100' : 'hover:bg-gray-50'
      )}
    >
      <div className="font-medium text-sm text-gray-900 truncate">{a.name}</div>
      <div className="flex items-center gap-1.5 mt-1 flex-wrap">
        {a.tier && <TierBadge tier={a.tier} />}
        <WorthBadge worth={a.worth} />
        {a.solution && <span className="text-xs text-gray-400">{a.solution}</span>}
        {a.units && <span className="text-xs text-gray-400">· {a.units}u</span>}
        {a.state && <span className="text-xs text-gray-400">· {a.state}</span>}
        {a.owner && <span className="text-xs text-gray-400">· {a.owner.split(' ')[0]}</span>}
      </div>
    </div>
  );
}
