import { z } from 'zod';

const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE_REGEX.test(value)) {
    return false;
  }
  const [yearStr, monthStr, dayStr] = value.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }
  const utcDate = new Date(Date.UTC(year, month - 1, day));
  return (
    utcDate.getUTCFullYear() === year &&
    utcDate.getUTCMonth() === month - 1 &&
    utcDate.getUTCDate() === day
  );
}

export const IsoDateSchema = z.string().refine(isValidIsoDate, {
  message: 'Expected valid ISO calendar date (YYYY-MM-DD)',
});

export const VerificationStatusSchema = z.enum(['verified', 'pending']);
export const RegionCodeSchema = z.enum(['US', 'KR', 'EU', 'JP']);
export const CurrencyCodeSchema = z.enum(['USD', 'KRW', 'EUR', 'JPY']);

export const FxRatesSchema = z.strictObject({
  KRW: z.number().positive().nullable(),
  EUR: z.number().positive().nullable(),
  JPY: z.number().positive().nullable(),
});

export const DefaultVatRatesSchema = z.strictObject({
  US: z.number().min(0).max(1).nullable(),
  KR: z.number().min(0).max(1).nullable(),
  EU: z.number().min(0).max(1).nullable(),
  JP: z.number().min(0).max(1).nullable(),
});

export const FxSchema = z
  .strictObject({
    base_currency: z.literal('USD'),
    updated_at: IsoDateSchema,
    verification_status: VerificationStatusSchema,
    rates: FxRatesSchema,
    default_vat_rates: DefaultVatRatesSchema,
  })
  .superRefine((data, ctx) => {
    if (data.verification_status === 'verified') {
      (Object.keys(data.rates) as Array<keyof typeof data.rates>).forEach((key) => {
        if (data.rates[key] === null) {
          ctx.addIssue({
            code: 'custom',
            path: ['rates', key],
            message: `rates.${key} must not be null when verification_status is "verified"`,
          });
        }
      });
      (
        Object.keys(data.default_vat_rates) as Array<keyof typeof data.default_vat_rates>
      ).forEach((key) => {
        if (data.default_vat_rates[key] === null) {
          ctx.addIssue({
            code: 'custom',
            path: ['default_vat_rates', key],
            message: `default_vat_rates.${key} must not be null when verification_status is "verified"`,
          });
        }
      });
    }
  });

/**
 * Strictly separated schema for FX-converted estimates.
 * Must NEVER be mixed into official_local_prices inside tools.json.
 */
export const FxConvertedPriceSchema = z.strictObject({
  pricing_source: z.literal('fx_converted'),
  currency: z.enum(['KRW', 'EUR', 'JPY']),
  amount: z.number().nonnegative().nullable(),
  vat_included: z.boolean().nullable(),
  applied_rate: z.number().positive().nullable(),
  fx_updated_at: IsoDateSchema,
});

export type FxData = z.infer<typeof FxSchema>;
export type FxConvertedPrice = z.infer<typeof FxConvertedPriceSchema>;
export type VerificationStatus = z.infer<typeof VerificationStatusSchema>;
export type RegionCode = z.infer<typeof RegionCodeSchema>;
export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>;
