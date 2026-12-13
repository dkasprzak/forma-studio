import { z } from 'zod';
import {
  budgetOptions,
  materialOptions,
  plotOptions,
  projectTypes,
  styleOptions,
  timelineOptions,
} from '@/data/consultation';

export const limits = { short: 80, long: 600 } as const;

type Keys<T> = [keyof T & string, ...(keyof T & string)[]];

function keysOf<T extends object>(options: T): Keys<T> {
  return Object.keys(options) as Keys<T>;
}

/** A question that can stay unanswered. An empty string means no answer. */
function optionalChoice<T extends object>(options: T) {
  return z.union([z.literal(''), z.enum(keysOf(options))]);
}

function text(max: number) {
  return z
    .string()
    .trim()
    .max(max, { error: `Skróć odpowiedź do ${max} znaków` });
}

const isPositive = (value: string) =>
  value === '' || Number(value.replace(',', '.')) > 0;

/** Everything except contact details. Only this part is stored and sent. */
export const answersSchema = z.strictObject({
  projectType: z.enum(keysOf(projectTypes), {
    error: 'Wybierz rodzaj projektu',
  }),
  location: text(limits.short),
  area: z
    .string()
    .trim()
    .regex(/^(\d{1,5}([.,]\d{1,2})?)?$/, {
      error: 'Wpisz samą liczbę, na przykład 140',
    })
    .refine(isPositive, { error: 'Wpisz liczbę większą od zera' }),
  plot: optionalChoice(plotOptions),
  budget: optionalChoice(budgetOptions),
  timeline: optionalChoice(timelineOptions),
  style: optionalChoice(styleOptions),
  users: z
    .string()
    .trim()
    .regex(/^\d{0,4}$/, { error: 'Wpisz samą liczbę, na przykład 4' })
    .refine(isPositive, { error: 'Wpisz liczbę większą od zera' }),
  needs: text(limits.long),
  materials: z
    .array(z.enum(keysOf(materialOptions)))
    .max(keysOf(materialOptions).length),
  extra: text(limits.long),
});

const contactSchema = z.strictObject({
  name: text(limits.short).min(1, { error: 'Podaj imię i nazwisko' }),
  email: z
    .string()
    .trim()
    .max(254, { error: 'Adres e-mail jest za długi' })
    .pipe(z.email({ error: 'Podaj adres e-mail w formacie nazwa@domena.pl' })),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?\d([\s-]?\d){8,14})?$/, {
      error: 'Podaj co najmniej 9 cyfr albo zostaw puste pole',
    }),
  consent: z.boolean().refine(Boolean, {
    error: 'Zaznacz, żeby przejść do podsumowania',
  }),
});

export const consultationSchema = z.strictObject({
  ...answersSchema.shape,
  ...contactSchema.shape,
});

export type Answers = z.output<typeof answersSchema>;
export type ConsultationValues = z.output<typeof consultationSchema>;
export type FieldName = keyof ConsultationValues;

/** Fields of each step. The last step, the summary, has none. */
export const stepFields: readonly (readonly FieldName[])[] = [
  ['projectType'],
  ['location', 'area', 'plot', 'budget', 'timeline'],
  ['style', 'users', 'needs', 'materials', 'extra'],
  ['name', 'email', 'phone', 'consent'],
];

export const summaryStep = stepFields.length;
export const contactStep = summaryStep - 1;

export const emptyValues = {
  projectType: undefined,
  location: '',
  area: '',
  plot: '',
  budget: '',
  timeline: '',
  style: '',
  users: '',
  needs: '',
  materials: [],
  extra: '',
  name: '',
  email: '',
  phone: '',
  consent: false,
} satisfies Partial<ConsultationValues>;

/** Drops contact details, so that they cannot be stored or sent by accident. */
export function pickAnswers(values: Partial<ConsultationValues>) {
  const names = Object.keys(answersSchema.shape) as (keyof Answers)[];
  return Object.fromEntries(
    names.map((name) => [name, values[name]]),
  ) as Partial<Answers>;
}

export function hasInvalidAnswers(values: Partial<ConsultationValues>) {
  return !answersSchema.safeParse(pickAnswers(values)).success;
}

/** Index of the first step with an invalid answer, or -1. */
export function firstInvalidStep(values: unknown): number {
  const result = consultationSchema.safeParse(values);
  if (result.success) return -1;
  const invalid = new Set(result.error.issues.map(({ path }) => path[0]));
  return stepFields.findIndex((names) =>
    names.some((name) => invalid.has(name)),
  );
}
