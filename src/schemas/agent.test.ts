import { describe, expect, it } from 'vitest';
import { getAgents } from '../lib/agents';
import { AgentsFileSchema } from './agent';

describe('AI Agents schema & SSOT data', () => {
  it('validates src/data/agents.json with all 5 verified AI agents', () => {
    const agents = getAgents();
    expect(agents).toHaveLength(5);

    const slugs = agents.map((a) => a.slug);
    expect(slugs).toEqual([
      'meta-muse',
      'chatgpt-dots',
      'grok-bot',
      'tasks-in-gemini',
      'claude-cowork',
    ]);

    const geminiAgent = agents.find((a) => a.slug === 'tasks-in-gemini');
    expect(geminiAgent?.name).toBe('Tasks in Gemini');
    expect(geminiAgent?.former_name).toBe('Gemini Spark');
    expect(geminiAgent?.entry_price_usd).toBe(0);
  });

  it('rejects duplicate agent slugs', () => {
    const agents = getAgents();
    const dup = [agents[0], { ...agents[1], slug: agents[0].slug }];
    const parsed = AgentsFileSchema.safeParse(dup);
    expect(parsed.success).toBe(false);
  });
});
