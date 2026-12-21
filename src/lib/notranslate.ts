/**
 * Proper-noun protection for browser auto-translation.
 * Splits text into segments; protected segments are rendered inside
 * <span translate="no" class="notranslate"> by NoTranslateText.astro.
 */

export interface NoTranslateSegment {
  text: string;
  protect: boolean;
}

/** Longer phrases first so they win over their shorter parts. */
export const NO_TRANSLATE_TERMS: readonly string[] = [
  'Microsoft 365 Personal',
  'Microsoft 365 Family',
  'Microsoft 365 Premium',
  'Microsoft 365 Pro',
  'Microsoft 365',
  'Microsoft Copilot',
  'Google AI Ultra 20x',
  'Google AI Ultra 5x',
  'Google AI Ultra',
  'Google AI Plus',
  'Google AI Pro',
  'Google Workspace',
  'Tasks in Gemini',
  'Gemini Spark',
  'ChatGPT Dots',
  'Claude Cowork',
  'Claude Code',
  'Meta Muse',
  'Grok Build',
  'Grok Bot',
  'AI Agents',
  'aiplancheck',
  'AIPlanCheck',
  'ChatGPT',
  'Perplexity',
  'Midjourney',
  'Anthropic',
  'Copilot',
  'Gemini',
  'Claude',
  'OpenAI',
  'Premium',
  'Standard',
  'Maximum',
  'Sonnet',
  'Haiku',
  'Opus',
  'Ultra',
  'Super',
  'Power',
  'Basic',
  'Plus',
  'Mega',
  'Grok',
  'Meta',
  'xAI',
  'Max',
  'Pro',
  'Go',
] as const;

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const TERM_PATTERN = new RegExp(
  `(?<![A-Za-z0-9])(?:${NO_TRANSLATE_TERMS.map(escapeRegExp).join('|')})(?![A-Za-z0-9])`,
  'g',
);

export function splitNoTranslateSegments(input: string): NoTranslateSegment[] {
  const text = input ?? '';
  if (text.length === 0) return [];
  const segments: NoTranslateSegment[] = [];
  let lastIndex = 0;
  for (const match of text.matchAll(TERM_PATTERN)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      segments.push({ text: text.slice(lastIndex, start), protect: false });
    }
    segments.push({ text: match[0], protect: true });
    lastIndex = start + match[0].length;
  }
  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex), protect: false });
  }
  return segments;
}
