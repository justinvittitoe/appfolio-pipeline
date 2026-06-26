import type { Account, ActionType } from '../types';

export function buildActionPrompt(type: ActionType, account: Account): string {
  const base = `Account: ${account.name} | Solution: ${account.solution} | Units: ${account.units} | State: ${account.state} | Rep: ${account.owner} | Notes: ${account.notes}`;

  const prompts: Record<ActionType, string> = {
    talk_track: `Generate a personalized phone talk track for this account. Structure: Opening → Discovery questions → AppFolio RPM value pitch → Handle objections → Close with next step. Be conversational not scripted. Use their notes to personalize every section.\n\n${base}`,
    email: `Write a personalized follow-up email. Under 150 words. Include subject line. Reference specific pain from notes. Sign as ${account.owner}. No generic filler — every sentence should be specific to this account.\n\n${base}`,
    objections: `List the 3-5 most likely objections from this account based on their current solution (${account.solution}) and notes. Provide sharp, specific responses to each. Be direct and practical.\n\n${base}`,
    next_steps: `Give 3-5 specific prioritized next steps for ${account.owner} to take this week with this account. Include who to contact, what to say, what to send, and exact timing.\n\n${base}`,
  };

  return prompts[type];
}
