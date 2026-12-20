import { getLocalizedPath, type Locale } from '../../i18n/common';
import type { Discount } from '../../schemas/discount';
import type { VerificationStatus } from '../../schemas/fx';
import type { Tool } from '../../schemas/tool';

export type ChangelogEventKind =
  | 'tool_change'
  | 'tool_verification'
  | 'discount_verification';

export interface ChangelogTimelineItem {
  id: string;
  date: string;
  kind: ChangelogEventKind;
  toolSlug: string;
  toolName: string;
  toolPath: string;
  title: string;
  summary: string;
  verificationStatus: VerificationStatus;
  sourceUrl: string;
  secondaryPath?: string;
}

export interface VerificationSnapshot {
  totalTools: number;
  verifiedTools: number;
  pendingTools: number;
  totalToolChanges: number;
  totalDiscounts: number;
  latestDate: string | null;
}

const EVENT_KIND_PRIORITY: Record<ChangelogEventKind, number> = {
  tool_change: 0,
  discount_verification: 1,
  tool_verification: 2,
};

/**
 * Merges tool `change_log[]` entries, tool `last_verified` checks, and
 * `discounts.json` `last_verified` checks into a single reverse-chronological timeline.
 */
export function buildUnifiedChangelogTimeline(
  tools: readonly Tool[],
  discounts: readonly Discount[],
  locale: Locale,
): ChangelogTimelineItem[] {
  const items: ChangelogTimelineItem[] = [];
  const toolBySlug = new Map<string, Tool>();
  const discountsPath = getLocalizedPath('/discounts', locale);

  for (const tool of tools) {
    toolBySlug.set(tool.slug, tool);
    const toolPath = getLocalizedPath(`/tools/${tool.slug}`, locale);

    tool.change_log.forEach((entry, index) => {
      items.push({
        id: `tool-change:${tool.slug}:${entry.date}:${index}`,
        date: entry.date,
        kind: 'tool_change',
        toolSlug: tool.slug,
        toolName: tool.name,
        toolPath,
        title: tool.name,
        summary: locale === 'ko' ? entry.summary_ko : entry.summary_en,
        verificationStatus: tool.verification_status,
        sourceUrl: tool.source_url,
      });
    });

    items.push({
      id: `tool-verify:${tool.slug}:${tool.last_verified}`,
      date: tool.last_verified,
      kind: 'tool_verification',
      toolSlug: tool.slug,
      toolName: tool.name,
      toolPath,
      title: tool.name,
      summary:
        locale === 'ko'
          ? tool.verification_status === 'verified'
            ? `${tool.name} 공식 요금·한도 출처 검증 완료`
            : `${tool.name} 공식 출처 확인 기록 (세부 수치 검증 대기)`
          : tool.verification_status === 'verified'
            ? `${tool.name} official pricing & limits source verified`
            : `${tool.name} official source check logged (detailed figures pending)`,
      verificationStatus: tool.verification_status,
      sourceUrl: tool.source_url,
    });
  }

  for (const discount of discounts) {
    const matchedTool = toolBySlug.get(discount.tool_slug);
    const toolName = matchedTool?.name ?? discount.tool_slug;
    const toolPath = getLocalizedPath(`/tools/${discount.tool_slug}`, locale);

    items.push({
      id: `discount-verify:${discount.id}:${discount.last_verified}`,
      date: discount.last_verified,
      kind: 'discount_verification',
      toolSlug: discount.tool_slug,
      toolName,
      toolPath,
      title: locale === 'ko' ? discount.title_ko : discount.title_en,
      summary: locale === 'ko' ? discount.description_ko : discount.description_en,
      verificationStatus: discount.verification_status,
      sourceUrl: discount.source_url,
      secondaryPath: discountsPath,
    });
  }

  items.sort((a, b) => {
    const dateDiff = b.date.localeCompare(a.date);
    if (dateDiff !== 0) {
      return dateDiff;
    }
    const kindDiff = EVENT_KIND_PRIORITY[a.kind] - EVENT_KIND_PRIORITY[b.kind];
    if (kindDiff !== 0) {
      return kindDiff;
    }
    const nameDiff = a.toolName.localeCompare(b.toolName);
    if (nameDiff !== 0) {
      return nameDiff;
    }
    return a.id.localeCompare(b.id);
  });

  return items;
}

/**
 * Computes summary counts across tools and discounts for the Changelog header strip.
 */
export function summarizeVerificationSnapshot(
  tools: readonly Tool[],
  discounts: readonly Discount[],
): VerificationSnapshot {
  let verifiedTools = 0;
  let pendingTools = 0;
  let totalToolChanges = 0;
  let latestDate: string | null = null;

  const trackDate = (candidate: string): void => {
    if (latestDate === null || candidate.localeCompare(latestDate) > 0) {
      latestDate = candidate;
    }
  };

  for (const tool of tools) {
    if (tool.verification_status === 'verified') {
      verifiedTools += 1;
    } else {
      pendingTools += 1;
    }
    totalToolChanges += tool.change_log.length;
    trackDate(tool.last_verified);
    for (const entry of tool.change_log) {
      trackDate(entry.date);
    }
  }

  for (const discount of discounts) {
    trackDate(discount.last_verified);
  }

  return {
    totalTools: tools.length,
    verifiedTools,
    pendingTools,
    totalToolChanges,
    totalDiscounts: discounts.length,
    latestDate,
  };
}
