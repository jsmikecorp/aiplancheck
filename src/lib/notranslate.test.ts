import { describe, expect, it } from 'vitest';
import { splitNoTranslateSegments } from './notranslate';

const protect = (text: string) =>
  splitNoTranslateSegments(text)
    .filter((s) => s.protect)
    .map((s) => s.text);

describe('notranslate proper-noun splitting', () => {
  it('protects tool, agent, vendor, and plan names and keeps surrounding text', () => {
    expect(protect('Claude Pro monthly')).toEqual(['Claude', 'Pro']);
    expect(protect('Tasks in Gemini (formerly Gemini Spark) by Google')).toEqual([
      'Tasks in Gemini',
      'Gemini Spark',
    ]);
    expect(protect('Microsoft 365 Personal')).toEqual(['Microsoft 365 Personal']);
    expect(protect('Perplexity and Midjourney')).toEqual(['Perplexity', 'Midjourney']);
    const segments = splitNoTranslateSegments('Grok Bot is included in Premium');
    expect(segments.map((s) => s.text).join('')).toBe('Grok Bot is included in Premium');
  });

  it('does not match names inside longer words', () => {
    expect(protect('Going forward, maximum usage')).toEqual([]);
  });
});
