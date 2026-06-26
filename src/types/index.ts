export type Tier = 'Tier 1' | 'Tier 2' | 'Tier 3' | 'Tier 4' | 'Tier 5' | '';
export type AccountWorth =
  | 'High Potential' | 'Nurture' | 'Working' | 'Difficult'
  | 'Not Workable' | 'Opp' | 'Hard to reach' | 'Not a fit' | '';
export type TabType = 'full' | 'hot';
export type TierFilter = 'All' | 'Tier 1' | 'Tier 2' | 'Tier 3' | 'Tier 4' | 'Tier 5+';
export type ActionType = 'talk_track' | 'email' | 'objections' | 'next_steps';

export interface Account {
  id: string;
  name: string;
  tier: Tier;
  worth: AccountWorth;
  solution: string;
  units: string;
  state: string;
  owner: string;
  notes: string;
  followUpReason?: string;
  hasDisco?: boolean;
  hasOpp?: boolean;
}

export interface GongCall {
  id: string;
  title: string;
  date: string;
  duration: number;
  summary: string;
  nextSteps: string[];
  keyMoments: string[];
}

export interface SlackMessage {
  id: string;
  text: string;
  user: string;
  timestamp: string;
  channel: string;
  permalink?: string;
}

export interface SalesforceOpportunity {
  id: string;
  name: string;
  stage: string;
  amount: number;
  closeDate: string;
  lastActivity: string;
  probability: number;
}

export interface SalesforceAccount {
  id: string;
  name: string;
  industry: string;
  annualRevenue: number;
  lastActivityDate: string;
  opportunity?: SalesforceOpportunity;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface IntegrationData {
  gongCalls: GongCall[];
  slackMessages: SlackMessage[];
  sfAccount: SalesforceAccount | null;
  isLoading: boolean;
  error: string | null;
}
