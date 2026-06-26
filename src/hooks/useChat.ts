import { useState, useCallback } from 'react';
import { sendChatMessage } from '../api/anthropic';
import { usePipelineStore } from '../store/pipelineStore';
import { buildActionPrompt } from '../utils/prompts';
import type { ActionType, ChatMessage, GongCall, SlackMessage } from '../types';

export function useChat(gongCalls: GongCall[], slackMessages: SlackMessage[]) {
  const [loading, setLoading] = useState(false);
  const { messages, addMessage, selectedAccount, accounts } = usePipelineStore();

  const send = useCallback(async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: text, timestamp: new Date() };
    addMessage(userMsg);
    setLoading(true);

    try {
      const reply = await sendChatMessage(
        [...messages, userMsg],
        selectedAccount,
        accounts,
        gongCalls,
        slackMessages
      );
      addMessage({ id: (Date.now() + 1).toString(), role: 'assistant', content: reply, timestamp: new Date() });
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Unknown error';
      addMessage({ id: (Date.now() + 1).toString(), role: 'assistant', content: `Error: ${msg}`, timestamp: new Date() });
    }

    setLoading(false);
  }, [loading, messages, selectedAccount, accounts, gongCalls, slackMessages, addMessage]);

  const quickAction = useCallback((type: ActionType) => {
    if (!selectedAccount) return;
    send(buildActionPrompt(type, selectedAccount));
  }, [selectedAccount, send]);

  return { send, quickAction, loading, messages };
}
