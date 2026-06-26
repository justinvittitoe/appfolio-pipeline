import { AccountList } from '../accounts/AccountList';

export function LeftPanel() {
  return (
    <div className="w-72 flex-shrink-0 flex flex-col overflow-hidden border-r border-gray-200">
      <AccountList />
    </div>
  );
}
