import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TopBar } from './components/layout/TopBar';
import { LeftPanel } from './components/layout/LeftPanel';
import { RightPanel } from './components/layout/RightPanel';
import { usePipelineStore } from './store/pipelineStore';

const queryClient = new QueryClient();

function PipelineApp() {
  const { accounts, hotAccounts } = usePipelineStore();
  return (
    <div className="h-screen flex flex-col overflow-hidden font-sans">
      <TopBar fullCount={accounts.length} hotCount={hotAccounts.length} />
      <div className="flex flex-1 overflow-hidden">
        <LeftPanel />
        <RightPanel />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <PipelineApp />
    </QueryClientProvider>
  );
}
