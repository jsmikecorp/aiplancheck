import { z } from 'zod';
import { CurrencyCodeSchema, IsoDateSchema, VerificationStatusSchema } from './fx';

export const PlatformSchema = z.enum(['web', 'ios', 'android']);
export const BillingCycleSchema = z.enum(['monthly', 'annual']);
export const MonetizationTypeSchema = z.enum(['traffic_only', 'affiliate']);
export const ToolCategorySchema = z.enum([
  'general_assistant',
  'ai_search',
  'coding',
  'multimodal',
  'other',
]);

export const OfficialLocalPriceEntrySchema = z.strictObject({
  amount: z.number().nonnegative().nullable(),
  currency: CurrencyCodeSchema,
  vat_included: z.boolean().nullable(),
});

export const PlatformPricesSchema = z.strictObject({
  web: OfficialLocalPriceEntrySchema.optional(),
  ios: OfficialLocalPriceEntrySchema.optional(),
  android: OfficialLocalPriceEntrySchema.optional(),
});

export const OfficialLocalPricesSchema = z.strictObject({
  US: PlatformPricesSchema.optional(),
  KR: PlatformPricesSchema.optional(),
  EU: PlatformPricesSchema.optional(),
  JP: PlatformPricesSchema.optional(),
});

export const PlanSchema = z
  .strictObject({
    plan_id: z.string().min(1),
    plan_name: z.string().min(1),
    billing_cycle: BillingCycleSchema,
    usd_base_price: z.number().nonnegative().nullable(),
    usd_vat_included: z.boolean().nullable(),
    official_local_prices: OfficialLocalPricesSchema,
  })
  .superRefine((plan, ctx) => {
    if (plan.usd_base_price !== null && plan.usd_vat_included === null) {
      ctx.addIssue({
        code: 'custom',
        path: ['usd_vat_included'],
        message:
          'usd_vat_included must be true or false when usd_base_price is specified to prevent VAT double-calculation',
      });
    }

    for (const [region, platforms] of Object.entries(plan.official_local_prices)) {
      if (!platforms) continue;
      for (const [platform, entry] of Object.entries(platforms)) {
        if (entry && entry.amount !== null && entry.vat_included === null) {
          ctx.addIssue({
            code: 'custom',
            path: ['official_local_prices', region, platform, 'vat_included'],
            message:
              'vat_included must be true or false when official_local_prices amount is specified to prevent VAT double-calculation',
          });
        }
      }
    }
  });

export const ChangeLogEntrySchema = z.strictObject({
  date: IsoDateSchema,
  summary_en: z.string().min(1),
  summary_ko: z.string().min(1),
});

export const ToolSchema = z
  .strictObject({
    id: z.string().min(1),
    slug: z
      .string()
      .regex(/^[a-z0-9-]+$/, 'slug must be lowercase alphanumeric kebab-case'),
    name: z.string().min(1),
    category: ToolCategorySchema,
    plans: z.array(PlanSchema).min(1),
    free_limits: z.strictObject({
      summary_en: z.string().nullable(),
      summary_ko: z.string().nullable(),
      hard_cap_notes: z.string().nullable(),
      verification_status: VerificationStatusSchema,
    }),
    paid_limits: z.strictObject({
      summary_en: z.string().nullable(),
      summary_ko: z.string().nullable(),
      hidden_limit_notes: z.string().nullable(),
      verification_status: VerificationStatusSchema,
    }),
    api_breakeven_note: z.strictObject({
      summary_en: z.string().nullable(),
      summary_ko: z.string().nullable(),
      verification_status: VerificationStatusSchema,
    }),
    context_window: z.strictObject({
      free_tokens: z.number().int().positive().nullable(),
      paid_tokens: z.number().int().positive().nullable(),
      notes_en: z.string().nullable(),
      notes_ko: z.string().nullable(),
      verification_status: VerificationStatusSchema,
    }),
    privacy_opt_out: z.strictObject({
      training_opt_out_available: z.boolean().nullable(),
      default_opt_in: z.boolean().nullable(),
      notes_en: z.string().nullable(),
      notes_ko: z.string().nullable(),
      verification_status: VerificationStatusSchema,
    }),
    localization: z.strictObject({
      korean_ui: z.boolean().nullable(),
      korean_quality_note: z.string().nullable(),
      hwp_support: z.boolean().nullable(),
      korean_corporate_card_support: z.boolean().nullable(),
      korean_tax_invoice_available: z.boolean().nullable(),
      verification_status: VerificationStatusSchema,
    }),
    cancel_refund_difficulty: z.strictObject({
      rating: z.enum(['easy', 'moderate', 'hard']).nullable(),
      notes_en: z.string().nullable(),
      notes_ko: z.string().nullable(),
      verification_status: VerificationStatusSchema,
    }),
    monetization_type: MonetizationTypeSchema,
    last_verified: IsoDateSchema,
    verification_status: VerificationStatusSchema,
    source_url: z.url(),
    affiliate_url: z.url().nullable(),
    change_log: z.array(ChangeLogEntrySchema),
  })
  .superRefine((tool, ctx) => {
    if (tool.monetization_type === 'traffic_only' && tool.affiliate_url !== null) {
      ctx.addIssue({
        code: 'custom',
        path: ['affiliate_url'],
        message: 'affiliate_url must be null when monetization_type is "traffic_only"',
      });
    }

    if (
      tool.monetization_type === 'affiliate' &&
      tool.verification_status === 'verified' &&
      tool.affiliate_url === null
    ) {
      ctx.addIssue({
        code: 'custom',
        path: ['affiliate_url'],
        message:
          'affiliate_url must be specified when monetization_type is "affiliate" and verification_status is "verified"',
      });
    }

    const seenPlanIds = new Set<string>();
    tool.plans.forEach((plan, idx) => {
      if (seenPlanIds.has(plan.plan_id)) {
        ctx.addIssue({
          code: 'custom',
          path: ['plans', idx, 'plan_id'],
          message: `Duplicate plan_id "${plan.plan_id}" in tool "${tool.slug}"`,
        });
      }
      seenPlanIds.add(plan.plan_id);
    });
  });

export const ToolsFileSchema = z
  .array(ToolSchema)
  .min(1)
  .superRefine((tools, ctx) => {
    const seenIds = new Set<string>();
    const seenSlugs = new Set<string>();

    tools.forEach((tool, idx) => {
      if (seenIds.has(tool.id)) {
        ctx.addIssue({
          code: 'custom',
          path: [idx, 'id'],
          message: `Duplicate tool id "${tool.id}"`,
        });
      }
      seenIds.add(tool.id);

      if (seenSlugs.has(tool.slug)) {
        ctx.addIssue({
          code: 'custom',
          path: [idx, 'slug'],
          message: `Duplicate tool slug "${tool.slug}"`,
        });
      }
      seenSlugs.add(tool.slug);
    });
  });

export type OfficialLocalPriceEntry = z.infer<typeof OfficialLocalPriceEntrySchema>;
export type Plan = z.infer<typeof PlanSchema>;
export type Tool = z.infer<typeof ToolSchema>;
