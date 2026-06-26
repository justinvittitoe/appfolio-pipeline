import type { GongCall } from '../../types';
import { formatDuration, formatRelativeDate } from '../../utils/tierHelpers';
import { PhoneCall, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface GongPanelProps { calls: GongCall[]; isLoading: boolean }

export function GongPanel({ calls, isLoading }: GongPanelProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  if (isLoading) return <div className="p-3 text-xs text-gray-400 animate-pulse">Loading Gong calls…</div>;
  if (!calls.length) return null;

  return (
    <div className="border-b border-gray-200">
      <div className="px-4 py-2 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
        <PhoneCall className="w-3.5 h-3.5 text-purple-500" />
        <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Gong Calls ({calls.length})</span>
      </div>
      {calls.map(call => (
        <div key={call.id} className="border-b border-gray-100 last:border-0">
          <button
            onClick={() => setExpanded(expanded === call.id ? null : call.id)}
            className="w-full text-left px-4 py-2.5 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-gray-800">{call.title}</p>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />{formatDuration(call.duration)}
                  </span>
                  <span className="text-xs text-gray-400">{formatRelativeDate(call.date)}</span>
                </div>
              </div>
              {expanded === call.id ? <ChevronUp className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" />}
            </div>
          </button>
          {expanded === call.id && (
            <div className="px-4 pb-3 space-y-2">
              <p className="text-xs text-gray-600 leading-relaxed">{call.summary}</p>
              {call.nextSteps.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-1">Next Steps</p>
                  <ul className="space-y-0.5">
                    {call.nextSteps.map((s, i) => <li key={i} className="text-xs text-gray-600 flex gap-1.5"><span className="text-green-500">→</span>{s}</li>)}
                  </ul>
                </div>
              )}
              {call.keyMoments.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-1">Key Moments</p>
                  <ul className="space-y-0.5">
                    {call.keyMoments.map((m, i) => <li key={i} className="text-xs text-gray-500 font-mono">{m}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
