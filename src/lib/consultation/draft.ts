import {
  type Answers,
  answersSchema,
  type ConsultationValues,
  contactStep,
  pickAnswers,
} from '@/lib/consultation/schema';

const storageKey = 'forma-konsultacja';

interface Draft {
  answers: Partial<Answers>;
  step: number;
}

/** Reads the saved answers. Each field is checked, invalid ones are skipped. */
export function loadDraft(): Draft {
  const empty: Draft = { answers: {}, step: 0 };
  try {
    const saved: unknown = JSON.parse(
      sessionStorage.getItem(storageKey) ?? 'null',
    );
    if (typeof saved !== 'object' || saved === null) return empty;
    const { answers, step } = saved as Record<string, unknown>;
    const source = (answers ?? {}) as Record<string, unknown>;
    const valid = Object.entries(answersSchema.shape).flatMap(
      ([name, schema]) => {
        const result = schema.safeParse(source[name]);
        return result.success ? [[name, result.data] as const] : [];
      },
    );
    const restored = Object.fromEntries(valid) as Partial<Answers>;
    return {
      answers: restored,
      step:
        restored.projectType && Number.isInteger(step)
          ? Math.min(Math.max(Number(step), 0), contactStep)
          : 0,
    };
  } catch {
    return empty;
  }
}

/** Saves answers for this tab only. Contact details are never written. */
export function saveDraft(values: Partial<ConsultationValues>, step: number) {
  try {
    sessionStorage.setItem(
      storageKey,
      JSON.stringify({ answers: pickAnswers(values), step }),
    );
  } catch {
    // Storage can be blocked or full. The form works without it.
  }
}

export function clearDraft() {
  try {
    sessionStorage.removeItem(storageKey);
  } catch {
    // Nothing was stored.
  }
}
