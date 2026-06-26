import type { Account, ActionType } from '../../types';
import { TierBadge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface AccountHeaderProps {
  account: Account;
  onAction: (type: ActionType) => void;
  isLoading: boolean;
}

export function AccountHeader({ account: a, onAction, isLoading }: AccountHeaderProps) {
  const actions: { type: ActionType; label: string; emoji: string }[] = [
    { type: 'talk_track', label: 'Talk Track', emoji: '📞' },
    { type: 'email', label: 'Email', emoji: '✉️' },
    { type: 'objections', label: 'Objections', emoji: '🛡️' },
    { type: 'next_steps', label: 'Next Steps', emoji: '✅' },
  ];

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3">
      <h2 className="text-base font-semibold text-gray-900">{a.name}</h2>
      <div className="flex items-center gap-2 mt-1.5 flex-wrap">
        {a.tier && <TierBadge tier={a.tier} />}
        {[a.worth, a.solution, a.units ? `${a.units} units` : '', a.state].filter(Boolean).map((v, i) => (
          <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">{v}</span>
        ))}
        {a.owner && <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">👤 {a.owner}</span>}
      </div>
      <div className="flex gap-2 mt-2.5 flex-wrap">
        {actions.map(({ type, label, emoji }) => (
          <Button key={type} variant={type === 'talk_track' ? 'primary' : 'secondary'} size="sm"
            onClick={() => onAction(type)} disabled={isLoading}>
            {emoji} {label}
          </Button>
        ))}
      </div>
      {a.notes && (
        <div className="mt-2.5 bg-amber-50 border-l-2 border-amber-300 rounded-r-lg px-3 py-2 text-xs text-gray-600 leading-relaxed max-h-24 overflow-y-auto whitespace-pre-wrap">
          {a.notes}
        </div>
      )}
    </div>
  );
}
