import { create } from 'zustand';
import type { Account, ChatMessage, TabType, TierFilter } from '../types';

interface PipelineStore {
  accounts: Account[];
  hotAccounts: Account[];
  setAccounts: (full: Account[], hot: Account[]) => void;

  tab: TabType;
  setTab: (tab: TabType) => void;

  tierFilter: TierFilter;
  setTierFilter: (tier: TierFilter) => void;

  search: string;
  setSearch: (s: string) => void;

  selectedAccount: Account | null;
  setSelectedAccount: (a: Account | null) => void;

  messages: ChatMessage[];
  addMessage: (m: ChatMessage) => void;
  clearMessages: () => void;
}

export const usePipelineStore = create<PipelineStore>((set) => ({
  accounts: [],
  hotAccounts: [],
  setAccounts: (accounts, hotAccounts) => set({ accounts, hotAccounts }),

  tab: 'full',
  setTab: (tab) => set({ tab, selectedAccount: null, messages: [] }),

  tierFilter: 'All',
  setTierFilter: (tierFilter) => set({ tierFilter }),

  search: '',
  setSearch: (search) => set({ search }),

  selectedAccount: null,
  setSelectedAccount: (selectedAccount) => set({ selectedAccount, messages: [] }),

  messages: [],
  addMessage: (m) => set((s) => ({ messages: [...s.messages, m] })),
  clearMessages: () => set({ messages: [] }),
}));
