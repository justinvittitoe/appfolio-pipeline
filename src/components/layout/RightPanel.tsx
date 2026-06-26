import { usePipelineStore } from '../../store/pipelineStore';
import { useIntegrations } from '../../hooks/useIntegrations';
import { AccountHeader } from '../accounts/AccountHeader';
import { ChatArea } from '../chat/ChatArea';
import { GongPanel } from '../integrations/GongPanel';
import { SlackPanel } from '../integrations/SlackPanel';
import { SalesforcePanel } from '../integrations/SalesforcePanel';
import { useChat } from '../../hooks/useChat';
import type { ActionType } from '../../types';

export function RightPanel() {
  const { selectedAccount } = usePipelineStore();
  const integrations = useIntegrations(selectedAccount?.name ?? null);
  const { quickAction, loading } = useChat(integrations.gongCalls, integrations.slackMessages);

  return (
    <div className="flex flex-1 overflow-hidden min-w-0">
      <div className="flex flex-col flex-1 overflow-hidden bg-gray-50">
        {selectedAccount && (
          <AccountHeader
            account={selectedAccount}
            onAction={(type: ActionType) => quickAction(type)}
            isLoading={loading}
          />
        )}
        <ChatArea
          gongCalls={integrations.gongCalls}
          slackMessages={integrations.slackMessages}
          onAction={(type: ActionType) => quickAction(type)}
        />
      </div>

      {selectedAccount && (
        <div className="w-72 flex-shrink-0 border-l border-gray-200 bg-white overflow-y-auto">
          <div className="px-4 py-2.5 border-b border-gray-200">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Integrations</p>
          </div>
          <SalesforcePanel sfAccount={integrations.sfAccount} isLoading={integrations.isLoading} />
          <GongPanel calls={integrations.gongCalls} isLoading={integrations.isLoading} />
          <SlackPanel messages={integrations.slackMessages} isLoading={integrations.isLoading} />
        </div>
      )}
    </div>
  );
}
