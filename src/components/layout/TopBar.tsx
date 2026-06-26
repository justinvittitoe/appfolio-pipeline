import { usePipelineStore } from '../../store/pipelineStore';
import type { TabType } from '../../types';

interface TopBarProps { hotCount: number; fullCount: number }

export function TopBar({ hotCount, fullCount }: TopBarProps) {
  const { tab, setTab } = usePipelineStore();

  const tabs: { id: TabType; label: string; count: number }[] = [
    { id: 'full', label: 'Full Account List', count: fullCount },
    { id: 'hot', label: '🔥 Hot Sheet', count: hotCount },
  ];

  return (
    <div className="bg-white border-b border-gray-200 flex h-11 flex-shrink-0">
      {tabs.map(t => (
        <button key={t.id} onClick={() => setTab(t.id)}
          className={`h-full px-5 border-b-2 font-medium text-sm flex items-center gap-2 transition-all ${
            tab === t.id ? 'text-gray-900 border-gray-900' : 'text-gray-400 border-transparent hover:text-gray-600'
          }`}>
          {t.label}
          <span className="bg-gray-100 text-gray-500 text-xs px-2 py-0.5 rounded-full">{t.count}</span>
        </button>
      ))}
    </div>
  );
}
