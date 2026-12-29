import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { pathToFileURL } from 'node:url';

/** Netlify credit saving ends when the billing period resets. */
export const CREDIT_SAVING_UNTIL = '2027-01-06T17:00:00+09:00';

const CONTENT_FILES = new Set([
  'src/data/tools.json',
  'src/data/discounts.json',
  'src/data/agents.json',
]);
// Calendar/verification metadata only. Discount expiry dates remain content.
const TIMESTAMP_FIELDS = new Set(['last_verified', 'updated_at', 'generated_at', 'synced_at']);

/** @param {unknown} value @returns {unknown} */
function stripTimestamps(value) {
  if (Array.isArray(value)) return value.map(stripTimestamps);
  if (value !== null && typeof value === 'object') {
    /** @type {Record<string, unknown>} */
    const result = {};
    for (const [key, child] of Object.entries(value)) {
      if (!TIMESTAMP_FIELDS.has(key)) result[key] = stripTimestamps(child);
    }
    return result;
  }
  return value;
}

/**
 * @param {string} file
 * @param {string | null} before
 * @param {string | null} after
 */
export function isContentChange(file, before, after) {
  if (before === after) return false;
  // Adding or deleting a file, or changing an unknown file, is a real change.
  if (before === null || after === null) return true;
  if (!file.endsWith('.json')) return true;
  if (!CONTENT_FILES.has(file) && file !== 'src/data/fx.json') return true;

  const oldData = JSON.parse(before);
  const newData = JSON.parse(after);
  if (file === 'src/data/fx.json') {
    // Only exchange rates are ignored. VAT defaults and other settings still count.
    const stripFx = (/** @type {Record<string, unknown>} */ data) => {
      const { rates, updated_at, ...rest } = data;
      return rest;
    };
    return !isDeepStrictEqual(stripFx(oldData), stripFx(newData));
  }
  return !isDeepStrictEqual(stripTimestamps(oldData), stripTimestamps(newData));
}

/** @param {string[]} args */
function git(args) {
  return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
}

/**
 * @param {Date} [now]
 * @returns {{ changed: boolean, saving: boolean, deploy: boolean, message: string, contentFiles: string[] }}
 */
export function decide(now = new Date()) {
  const changed = git(['diff', '--name-only', '--no-renames', '-z', 'HEAD', '--', 'src/data/'])
    .split('\0').filter(Boolean);
  const saving = now.getTime() < Date.parse(CREDIT_SAVING_UNTIL);
  if (!Number.isFinite(now.getTime())) throw new Error('Invalid decision time');

  /** @type {string[]} */
  const contentFiles = [];
  if (saving) {
    const tracked = new Set(git(['ls-tree', '-r', '--name-only', '-z', 'HEAD', '--', 'src/data/']).split('\0').filter(Boolean));
    for (const file of changed) {
      const before = tracked.has(file) ? git(['show', `HEAD:${file}`]) : null;
      const after = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
      if (isContentChange(file, before, after)) contentFiles.push(file);
    }
  } else {
    contentFiles.push(...changed);
  }

  const hasChanges = changed.length > 0;
  const deploy = hasChanges ? contentFiles.length > 0 : !saving;
  const base = 'chore(data): daily sync from sheets/fx';
  return {
    changed: hasChanges,
    saving,
    deploy,
    message: saving && hasChanges && !deploy ? `${base} [skip netlify]` : base,
    contentFiles,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = decide();
  console.log(JSON.stringify(result));
  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(
      process.env.GITHUB_OUTPUT,
      `changed=${result.changed}\ncommit_message=${result.message}\ntrigger_hook=${!result.changed && !result.saving}\n`,
    );
  }
}
