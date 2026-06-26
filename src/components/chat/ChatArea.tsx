import { useEffect, useRef } from 'react';
import { ChatMessage, LoadingMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { useChat } from '../../hooks/useChat';
import { usePipelineStore } from '../../store/pipelineStore';
import type { GongCall, SlackMessage, ActionType } from '../../types';

interface ChatAreaProps {
  gongCalls: GongCall[];
  slackMessages: SlackMessage[];
  onAction: (type: ActionType) => void;
}

const QUICK_PROMPTS = [
  ['Who are the highest priority Tier 1 High Potential accounts?', 'Highest priority accounts'],
  ['List all Buildium accounts marked High Potential', 'Buildium targets'],
  ['Which accounts mention affordable housing or HUD?', 'Affordable housing plays'],
  ['Which accounts need re-engagement based on notes?', 'Re-engagement targets'],
];

export function ChatArea({ gongCalls, slackMessages }: ChatAreaProps) {
  const { messages, selectedAccount } = usePipelineStore();
  const { send, quickAction, loading } = useChat(gongCalls, slackMessages);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);

  const showWelcome = messages.length === 0 && !selectedAccount;
  const showAccountWelcome = messages.length === 0 && selectedAccount;

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
        {showWelcome && (
          <div className="flex flex-col items-center justify-center flex-1 gap-4 text-center py-10">
            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-2xl">🏠</div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">AppFolio Pipeline AI</h2>
              <p className="text-sm text-gray-500 max-w-xs mt-1 leading-relaxed">
                Select any account to generate talk tracks, emails, and next steps — or ask anything about your pipeline.
              </p>
            </div>
            <div className="flex flex-col gap-2 w-full max-w-sm">
              {QUICK_PROMPTS.map(([q, label]) => (
                <button key={label} onClick={() => send(q)}
                  className="px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 text-left flex justify-between items-center hover:bg-gray-50 hover:border-gray-300 transition-all">
                  {label}<span className="text-gray-400">↗</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {showAccountWelcome && (
          <div className="flex flex-col items-center justify-center flex-1 gap-3 text-center py-8">
            <p className="text-sm text-gray-500">
              Use the buttons above to generate a talk track, email, objection handlers, or next steps for <strong>{selectedAccount.name}</strong>. Or type a question below.
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {(['talk_track', 'email', 'objections', 'next_steps'] as ActionType[]).map(type => (
                <button key={type} onClick={() => quickAction(type)}
                  className="text-xs px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors capitalize">
                  {type.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map(m => <ChatMessage key={m.id} message={m} />)}
        {loading && <LoadingMessage />}
        <div ref={bottomRef} />
      </div>

      <ChatInput
        onSend={send}
        disabled={loading}
        placeholder={selectedAccount ? `Ask about ${selectedAccount.name} or your pipeline…` : 'Ask about your pipeline…'}
      />
    </div>
  );
}
