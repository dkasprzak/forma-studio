import { z } from 'zod';

/** One shape for both modes, also used as the output format for the model. */
export const investorBriefSchema = z.object({
  brief: z.string(),
  needs: z.array(z.string()),
  topics: z.array(z.string()),
  documents: z.array(z.string()),
  nextSteps: z.array(z.string()),
});

export type InvestorBrief = z.infer<typeof investorBriefSchema>;

export const assistantResponseSchema = z.object({
  mode: z.enum(['ai', 'demo']),
  result: investorBriefSchema,
});

export type AssistantResponse = z.infer<typeof assistantResponseSchema>;

export const assistantErrorSchema = z.object({ error: z.string() });
