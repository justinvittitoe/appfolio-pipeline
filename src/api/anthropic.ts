import { env } from '../config/env';
import type { ChatMessage, Account, GongCall, SlackMessage } from '../types';

const MOCK_RESPONSES: Record<string, string> = {
  talk_track: `**Opening:**
"Hi [Name], this is [Rep] from AppFolio — I know you're currently on [Current Solution] and wanted to reach out because we're seeing a lot of [Current Solution] users making the switch to AppFolio's RPM platform lately. Do you have 2 minutes?"

**Discovery Questions:**
- "How are you currently handling owner reporting and reconciliation each month?"
- "When it comes to maintenance workflows, are there any gaps between your field teams and your accounting side?"
- "If you could eliminate one manual process from your team's day, what would it be?"

**Value Pitch:**
"What we're seeing with teams your size is that AppFolio's AI-powered platform cuts reporting time by up to 60%, automates the maintenance-to-invoice workflow, and gives owners a real-time portal that reduces inbound calls by about 40%."

**Handle Objections:**
- Cost concern: "What's the cost of your team spending X hours a month on manual work?"
- Happy with current system: "Totally understand — what would need to be true for you to take a second look?"
- Need to involve others: "Who else should be on a quick 20-minute demo call?"

**Close:**
"I'd love to show you a 20-minute demo tailored to [specific pain]. Does Thursday at 2pm or Friday at 10am work?"`,

  email: `**Subject:** Quick question about [Current Solution] + AppFolio

Hi [Name],

I noticed you're managing [X] units on [Current Solution] and wanted to reach out — a lot of property managers at your scale have been making the move to AppFolio's RPM platform lately, mainly because of the time it saves on reporting and owner communication.

Based on your notes, it sounds like [specific pain from notes] is a current challenge. We help teams eliminate that in the first 30 days.

Would a 20-minute demo be worth your time this week?

[Rep Name]
AppFolio | Real Estate Performance Management`,

  objections: `**1. "We're happy with our current solution"**
Response: "Totally understand — most of our best customers said the same thing before they saw what was possible. What would need to change about your current setup for you to take a fresh look?"

**2. "The price is too high"**
Response: "I get that — can I ask what your team currently spends in hours per month on manual reporting and reconciliation? For most teams your size, AppFolio pays for itself in recovered time alone within 60 days."

**3. "We just switched and don't want to change again"**
Response: "Makes complete sense. When would be the right time to revisit — end of your current contract? Q4? I'd rather reach out when the timing works for you."

**4. "We need buy-in from the owner/accountant"**
Response: "Absolutely — what if I put together a one-pager specifically for them? Or we could do a 20-minute call where I answer their questions directly."

**5. "We're too small/busy right now"**
Response: "Totally fair. The managers who tell me they're too busy are usually the exact ones who benefit most from automation. What if I sent you a 3-minute video walkthrough you could review on your own time?"`,

  next_steps: `**This Week — Priority Actions:**

1. **Today:** Send personalized follow-up email referencing the specific pain from your last call. Subject line should mention their current solution.

2. **Day 2:** Connect with secondary contact on LinkedIn with a brief note — don't pitch, just establish presence.

3. **Day 3:** Send the AppFolio vs [Current Solution] comparison one-pager with a handwritten note on the key differentiator most relevant to their notes.

4. **Day 4:** Call the decision maker directly (not the PM) before 10am — reference the conversation their team had with you.

5. **End of Week:** If no response, send a breakup email: "Should I close your file or is there a better time to reconnect?" — this consistently gets responses.`,
};

export async function sendChatMessage(
  messages: ChatMessage[],
  selectedAccount: Account | null,
  allAccounts: Account[],
  gongCalls: GongCall[],
  slackMessages: SlackMessage[]
): Promise<string> {
  const lastMessage = messages[messages.length - 1]?.content ?? '';
  const actionType = detectActionType(lastMessage);

  if (!env.flags.useRealAnthropic) {
    await new Promise(r => setTimeout(r, 1200));
    if (actionType && MOCK_RESPONSES[actionType]) {
      return MOCK_RESPONSES[actionType]
        .replace(/\[Name\]/g, selectedAccount?.name ?? 'the prospect')
        .replace(/\[Current Solution\]/g, selectedAccount?.solution ?? 'their current system')
        .replace(/\[Rep Name\]/g, selectedAccount?.owner ?? 'Your Rep')
        .replace(/\[X\]/g, selectedAccount?.units ?? 'X')
        .replace(/specific pain from notes/g, selectedAccount?.notes?.slice(0, 80) ?? 'their current challenges');
    }
    return generateMockPipelineAnswer(lastMessage, allAccounts);
  }

  const system = buildSystemPrompt(selectedAccount, allAccounts, gongCalls, slackMessages);
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': env.anthropic.apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system,
      messages: messages.slice(-10).map(m => ({ role: m.role, content: m.content })),
    }),
  });
  const data = await res.json();
  return data.content?.map((c: { text: string }) => c.text).join('') ?? 'No response received.';
}

function detectActionType(text: string): string | null {
  if (text.toLowerCase().includes('talk track')) return 'talk_track';
  if (text.toLowerCase().includes('email')) return 'email';
  if (text.toLowerCase().includes('objection')) return 'objections';
  if (text.toLowerCase().includes('next step')) return 'next_steps';
  return null;
}

function generateMockPipelineAnswer(question: string, accounts: Account[]): string {
  const q = question.toLowerCase();
  if (q.includes('buildium')) {
    const buildium = accounts.filter(a => a.solution.toLowerCase().includes('buildium'));
    return `There are **${buildium.length} Buildium accounts** in the pipeline:\n\n${buildium.slice(0, 5).map(a => `• **${a.name}** (${a.tier}) — ${a.units} units, ${a.state}, owned by ${a.owner}`).join('\n')}\n\n${buildium.length > 5 ? `...and ${buildium.length - 5} more.` : ''}\n\nTop priority Buildium targets are those marked High Potential with T1 tier — focus on accounts where the notes show active pain or recent contact.`;
  }
  if (q.includes('priority') || q.includes('highest')) {
    const t1hp = accounts.filter(a => a.tier === 'Tier 1' && a.worth === 'High Potential');
    return `**Top Priority Accounts (T1 + High Potential):**\n\n${t1hp.slice(0, 8).map((a, i) => `${i + 1}. **${a.name}** — ${a.solution}, ${a.units} units, ${a.state}\n   Rep: ${a.owner} | Notes: ${a.notes.slice(0, 100)}...`).join('\n\n')}`;
  }
  if (q.includes('affordable') || q.includes('hud') || q.includes('lihtc')) {
    const affordable = accounts.filter(a => a.notes.toLowerCase().includes('hud') || a.notes.toLowerCase().includes('affordable') || a.notes.toLowerCase().includes('lihtc') || a.notes.toLowerCase().includes('compliance'));
    return `**Affordable Housing / HUD Accounts (${affordable.length} found):**\n\n${affordable.map(a => `• **${a.name}** (${a.tier}) — ${a.owner}\n  ${a.notes.slice(0, 120)}...`).join('\n\n')}`;
  }
  if (q.includes('re-engage') || q.includes('follow up') || q.includes('follow-up')) {
    const reEngage = accounts.filter(a => a.notes.toLowerCase().includes('call back') || a.notes.toLowerCase().includes('re-engage') || a.notes.toLowerCase().includes('nurture'));
    return `**Re-engagement Targets (${reEngage.length} accounts):**\n\n${reEngage.slice(0, 6).map(a => `• **${a.name}** — ${a.owner}\n  ${a.notes.slice(0, 120)}...`).join('\n\n')}`;
  }
  return `I can see your full pipeline of **${accounts.length} accounts** with **${accounts.filter(a => a.worth === 'High Potential').length} High Potential** targets.\n\nTry asking me:\n• "Who are the highest priority accounts?"\n• "Show me all Buildium accounts"\n• "Which accounts need re-engagement?"\n• "Affordable housing plays"\n\nOr select an account and use the Talk Track, Email, Objections, or Next Steps buttons for personalized AI content.`;
}

function buildSystemPrompt(
  account: Account | null,
  accounts: Account[],
  gongCalls: GongCall[],
  slackMessages: SlackMessage[]
): string {
  return `You are AppFolio Pipeline AI, an expert sales assistant for AppFolio — a Real Estate Performance Management (RPM) platform. Help reps close deals with specific, actionable advice.

${account ? `
SELECTED ACCOUNT:
Name: ${account.name}
Tier: ${account.tier}
Worth: ${account.worth}
Current Solution: ${account.solution}
Units: ${account.units}
State: ${account.state}
Rep: ${account.owner}
Notes: ${account.notes}

RECENT GONG CALLS:
${gongCalls.map(c => `- ${c.title} (${c.date}): ${c.summary}`).join('\n')}

SLACK CONTEXT:
${slackMessages.map(m => `- ${m.user}: ${m.text}`).join('\n')}
` : ''}

PIPELINE (${accounts.length} accounts):
${accounts.slice(0, 100).map(a => `${a.name}|${a.tier}|${a.worth}|${a.solution}|${a.units}u|${a.state}|${a.owner}`).join('\n')}`;
}
