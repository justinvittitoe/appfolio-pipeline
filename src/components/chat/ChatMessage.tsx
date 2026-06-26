import type { ChatMessage as ChatMessageType } from '../../types';

interface ChatMessageProps { message: ChatMessageType }

export function ChatMessage({ message: m }: ChatMessageProps) {
  return (
    <div className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[88%] px-3.5 py-2.5 rounded-xl text-sm leading-relaxed whitespace-pre-wrap ${
        m.role === 'user'
          ? 'bg-gray-900 text-white rounded-br-sm'
          : 'bg-white text-gray-800 border border-gray-200 rounded-bl-sm'
      }`}>
        {m.content}
      </div>
    </div>
  );
}

export function LoadingMessage() {
  return (
    <div className="flex justify-start">
      <div className="bg-white border border-gray-200 rounded-xl rounded-bl-sm px-4 py-3">
        <div className="flex gap-1">
          {[0, 1, 2].map(i => (
            <div key={i} className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
