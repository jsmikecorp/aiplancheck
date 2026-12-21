import { z } from 'zod';
import { IsoDateSchema, VerificationStatusSchema } from './fx';

export const KrAvailabilityStatusSchema = z.enum(['available', 'limited', 'pending']);

export const AgentSchema = z.strictObject({
  id: z.string().min(1),
  slug: z
    .string()
    .regex(/^[a-z0-9-]+$/, 'slug must be lowercase alphanumeric kebab-case'),
  name: z.string().min(1),
  former_name: z.string().min(1).nullable(),
  vendor: z.string().min(1),
  related_tool_slug: z
    .string()
    .regex(/^[a-z0-9-]+$/)
    .nullable(),
  entry_price_usd: z.number().nonnegative().nullable(),
  included_plan_en: z.string().min(1),
  included_plan_ko: z.string().min(1),
  usage_limit_en: z.string().min(1),
  usage_limit_ko: z.string().min(1),
  execution_env_en: z.string().min(1),
  execution_env_ko: z.string().min(1),
  kr_availability_status: KrAvailabilityStatusSchema,
  kr_availability_en: z.string().min(1),
  kr_availability_ko: z.string().min(1),
  best_for_en: z.string().min(1),
  best_for_ko: z.string().min(1),
  caveats_en: z.string().min(1),
  caveats_ko: z.string().min(1),
  source_url: z.url(),
  last_verified: IsoDateSchema,
  verification_status: VerificationStatusSchema,
});

export const AgentsFileSchema = z
  .array(AgentSchema)
  .min(1)
  .superRefine((agents, ctx) => {
    const seenIds = new Set<string>();
    const seenSlugs = new Set<string>();

    agents.forEach((agent, idx) => {
      if (seenIds.has(agent.id)) {
        ctx.addIssue({
          code: 'custom',
          path: [idx, 'id'],
          message: `Duplicate agent id "${agent.id}"`,
        });
      }
      seenIds.add(agent.id);

      if (seenSlugs.has(agent.slug)) {
        ctx.addIssue({
          code: 'custom',
          path: [idx, 'slug'],
          message: `Duplicate agent slug "${agent.slug}"`,
        });
      }
      seenSlugs.add(agent.slug);
    });
  });

export type KrAvailabilityStatus = z.infer<typeof KrAvailabilityStatusSchema>;
export type Agent = z.infer<typeof AgentSchema>;
