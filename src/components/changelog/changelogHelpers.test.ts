import { describe, expect, it } from 'vitest';
import type { Discount } from '../../schemas/discount';
import type { Tool } from '../../schemas/tool';
import {
  buildUnifiedChangelogTimeline,
  summarizeVerificationSnapshot,
} from './changelogHelpers';

function makeTool(overrides: Partial<Tool> = {}): Tool {
  return {
    id: 'chatgpt',
    slug: 'chatgpt',
    name: 'ChatGPT',
    category: 'general_assistant',
    plans: [
      {
        plan_id: 'chatgpt-pending',
        plan_name: 'Pending Verification',
        billing_cycle: 'monthly',
        usd_base_price: null,
        usd_vat_included: null,
        official_local_prices: {},
      },
    ],
    free_limits: {
      summary_en: null,
      summary_ko: null,
      hard_cap_notes: null,
      verification_status: 'pending',
    },
    paid_limits: {
      summary_en: null,
      summary_ko: null,
      hidden_limit_notes: null,
      verification_status: 'pending',
    },
    api_breakeven_note: {
      summary_en: null,
      summary_ko: null,
      verification_status: 'pending',
    },
    context_window: {
      free_tokens: null,
      paid_tokens: null,
      notes_en: null,
      notes_ko: null,
      verification_status: 'pending',
    },
    privacy_opt_out: {
      training_opt_out_available: null,
      default_opt_in: null,
      notes_en: null,
      notes_ko: null,
      verification_status: 'pending',
    },
    localization: {
      korean_ui: null,
      korean_quality_note: null,
      hwp_support: null,
      korean_corporate_card_support: null,
      korean_tax_invoice_available: null,
      verification_status: 'pending',
    },
    cancel_refund_difficulty: {
      rating: null,
      notes_en: null,
      notes_ko: null,
      verification_status: 'pending',
    },
    monetization_type: 'traffic_only',
    last_verified: '2026-12-18',
    verification_status: 'pending',
    source_url: 'https://openai.com/chatgpt/pricing/',
    affiliate_url: null,
    change_log: [
      {
        date: '2026-12-10',
        summary_en: 'Initial pricing check.',
        summary_ko: '초기 요금 점검.',
      },
    ],
    ...overrides,
  };
}

function makeDiscount(overrides: Partial<Discount> = {}): Discount {
  return {
    id: 'disc-1',
    tool_slug: 'chatgpt',
    type: 'student',
    title_en: 'Student Offer',
    title_ko: '학생 할인',
    description_en: 'Verified student discount check.',
    description_ko: '검증된 학생 할인 확인.',
    discount_kind: 'percent',
    discount_value: 20,
    currency: null,
    applicable_plan_ids: null,
    stackable: false,
    expires_at: '2026-12-31',
    regions: ['US'],
    eligibility: 'Valid .edu email',
    source_url: 'https://example.com/offer',
    last_verified: '2026-12-20',
    verification_status: 'verified',
    ...overrides,
  };
}

describe('changelogHelpers', () => {
  it('merges tool change_log, tool last_verified, and discount checks newest first', () => {
    const tool = makeTool({
      last_verified: '2026-12-18',
      change_log: [
        {
          date: '2026-12-19',
          summary_en: 'Updated limit notes.',
          summary_ko: '한도 안내 업데이트.',
        },
        {
          date: '2026-12-10',
          summary_en: 'Initial entry.',
          summary_ko: '초기 항목.',
        },
      ],
    });
    const discount = makeDiscount({ last_verified: '2026-12-20' });

    const enTimeline = buildUnifiedChangelogTimeline([tool], [discount], 'en');
    expect(enTimeline.map((item) => [item.date, item.kind, item.toolPath])).toEqual([
      ['2026-12-20', 'discount_verification', '/tools/chatgpt/'],
      ['2026-12-19', 'tool_change', '/tools/chatgpt/'],
      ['2026-12-18', 'tool_verification', '/tools/chatgpt/'],
      ['2026-12-10', 'tool_change', '/tools/chatgpt/'],
    ]);
    expect(enTimeline[0].secondaryPath).toBe('/discounts/');

    const koTimeline = buildUnifiedChangelogTimeline([tool], [discount], 'ko');
    expect(koTimeline[0].toolPath).toBe('/ko/tools/chatgpt/');
    expect(koTimeline[0].secondaryPath).toBe('/ko/discounts/');
    expect(koTimeline[0].title).toBe('학생 할인');
    expect(koTimeline[1].summary).toBe('한도 안내 업데이트.');
  });

  it('handles empty inputs and computes summary snapshot accurately', () => {
    expect(buildUnifiedChangelogTimeline([], [], 'en')).toEqual([]);
    expect(summarizeVerificationSnapshot([], [])).toEqual({
      totalTools: 0,
      verifiedTools: 0,
      pendingTools: 0,
      totalToolChanges: 0,
      totalDiscounts: 0,
      latestDate: null,
    });

    const verifiedTool = makeTool({
      id: 'claude',
      slug: 'claude',
      name: 'Claude',
      verification_status: 'verified',
      last_verified: '2026-12-21',
      change_log: [],
    });
    const pendingTool = makeTool({
      last_verified: '2026-12-18',
      change_log: [
        { date: '2026-12-22', summary_en: 'Note', summary_ko: '노트' },
      ],
    });

    const snapshot = summarizeVerificationSnapshot([verifiedTool, pendingTool], []);
    expect(snapshot).toEqual({
      totalTools: 2,
      verifiedTools: 1,
      pendingTools: 1,
      totalToolChanges: 1,
      totalDiscounts: 0,
      latestDate: '2026-12-22',
    });
  });
});
