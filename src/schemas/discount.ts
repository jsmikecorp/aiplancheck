import { z } from 'zod';
import { CurrencyCodeSchema, IsoDateSchema, VerificationStatusSchema } from './fx';

export const DiscountTypeSchema = z.enum([
  'student',
  'educator',
  'nonprofit',
  'startup',
  'telecom_kr',
  'card_kr',
  'regional',
]);

export const DiscountKindSchema = z.enum([
  'percent',
  'fixed_amount',
  'free_months',
  'credit',
]);

export const DiscountRegionSchema = z.enum(['GLOBAL', 'US', 'KR', 'EU', 'JP']);

export const DiscountSchema = z
  .strictObject({
    id: z.string().min(1),
    tool_slug: z
      .string()
      .regex(/^[a-z0-9-]+$/, 'tool_slug must be lowercase alphanumeric kebab-case'),
    type: DiscountTypeSchema,
    title_en: z.string().min(1),
    title_ko: z.string().min(1),
    description_en: z.string().min(1),
    description_ko: z.string().min(1),
    discount_kind: DiscountKindSchema,
    discount_value: z.number().positive().nullable(),
    currency: CurrencyCodeSchema.nullable(),
    applicable_plan_ids: z.array(z.string().min(1)).nullable(),
    stackable: z.boolean(),
    expires_at: IsoDateSchema.nullable(),
    regions: z.array(DiscountRegionSchema).min(1),
    eligibility: z.string().min(1),
    source_url: z.url(),
    last_verified: IsoDateSchema,
    verification_status: VerificationStatusSchema,
  })
  .superRefine((discount, ctx) => {
    if (
      discount.discount_kind === 'percent' &&
      discount.discount_value !== null &&
      discount.discount_value > 100
    ) {
      ctx.addIssue({
        code: 'custom',
        path: ['discount_value'],
        message: 'discount_value for "percent" discounts must be > 0 and <= 100',
      });
    }

    if (
      (discount.discount_kind === 'fixed_amount' || discount.discount_kind === 'credit') &&
      discount.discount_value !== null &&
      discount.currency === null
    ) {
      ctx.addIssue({
        code: 'custom',
        path: ['currency'],
        message: `currency is required when discount_kind is "${discount.discount_kind}" and discount_value is specified`,
      });
    }

    if (discount.verification_status === 'verified' && discount.discount_value === null) {
      ctx.addIssue({
        code: 'custom',
        path: ['discount_value'],
        message: 'discount_value must not be null when verification_status is "verified"',
      });
    }
  });

export const DiscountsFileSchema = z.array(DiscountSchema).superRefine((discounts, ctx) => {
  const seenIds = new Set<string>();
  discounts.forEach((discount, idx) => {
    if (seenIds.has(discount.id)) {
      ctx.addIssue({
        code: 'custom',
        path: [idx, 'id'],
        message: `Duplicate discount id "${discount.id}"`,
      });
    }
    seenIds.add(discount.id);
  });
});

export type Discount = z.infer<typeof DiscountSchema>;
