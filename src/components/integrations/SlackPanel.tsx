import type { SlackMessage } from '../../types';
import { MessageSquare } from 'lucide-react';
import { formatRelativeDate } from '../../utils/tierHelpers';

interface SlackPanelProps { messages: SlackMessage[]; isLoading: boolean }

export function SlackPanel({ messages, isLoading }: SlackPanelProps) {
  if (isLoading) return <div className="p-3 text-xs text-gray-400 animate-pulse">Loading Slack messages…</div>;
  if (!messages.length) return null;

  return (
    <div className="border-b border-gray-200">
      <div className="px-4 py-2 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
        <MessageSquare className="w-3.5 h-3.5 text-green-500" />
        <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Slack Context ({messages.length})</span>
      </div>
      {messages.map(m => (
        <div key={m.id} className="px-4 py-2.5 border-b border-gray-100 last:border-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-gray-700">{m.user}</span>
            <span className="text-xs text-gray-400">#{m.channel}</span>
            <span className="text-xs text-gray-400 ml-auto">{formatRelativeDate(m.timestamp)}</span>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed">{m.text}</p>
        </div>
      ))}
    </div>
  );
}
