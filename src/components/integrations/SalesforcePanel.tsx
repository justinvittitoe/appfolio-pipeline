import type { SalesforceAccount } from '../../types';
import { BarChart2 } from 'lucide-react';
import { formatRelativeDate } from '../../utils/tierHelpers';

interface SalesforcePanelProps { sfAccount: SalesforceAccount | null; isLoading: boolean }

export function SalesforcePanel({ sfAccount, isLoading }: SalesforcePanelProps) {
  if (isLoading) return <div className="p-3 text-xs text-gray-400 animate-pulse">Loading Salesforce data…</div>;
  if (!sfAccount) return null;
  const opp = sfAccount.opportunity;

  return (
    <div className="border-b border-gray-200">
      <div className="px-4 py-2 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
        <BarChart2 className="w-3.5 h-3.5 text-blue-500" />
        <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Salesforce</span>
      </div>
      <div className="px-4 py-3 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-gray-50 rounded-lg p-2">
            <p className="text-xs text-gray-400">Last Activity</p>
            <p className="text-xs font-medium text-gray-700">{formatRelativeDate(sfAccount.lastActivityDate)}</p>
          </div>
          {opp && (
            <>
              <div className="bg-gray-50 rounded-lg p-2">
                <p className="text-xs text-gray-400">Stage</p>
                <p className="text-xs font-medium text-gray-700">{opp.stage}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-2">
                <p className="text-xs text-gray-400">ARR</p>
                <p className="text-xs font-medium text-gray-700">${opp.amount.toLocaleString()}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-2">
                <p className="text-xs text-gray-400">Probability</p>
                <p className="text-xs font-medium text-gray-700">{opp.probability}%</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
