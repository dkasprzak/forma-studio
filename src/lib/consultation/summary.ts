import {
  budgetOptions,
  consultationSteps,
  emptyAnswer,
  fieldLabels,
  materialOptions,
  plotOptions,
  projectTypes,
  styleOptions,
  timelineOptions,
} from '@/data/consultation';
import {
  type ConsultationValues,
  type FieldName,
  stepFields,
} from '@/lib/consultation/schema';

export interface SummaryRow {
  name: FieldName;
  label: string;
  /** Empty when the question was skipped. */
  value: string;
}

const choices: Partial<Record<FieldName, Readonly<Record<string, string>>>> = {
  projectType: projectTypes,
  plot: plotOptions,
  budget: budgetOptions,
  timeline: timelineOptions,
  style: styleOptions,
  materials: materialOptions,
};

/** The answer to one question in plain Polish, or an empty string. */
export function answerText(
  values: Partial<ConsultationValues>,
  name: FieldName,
): string {
  const value = values[name];
  if (typeof value === 'boolean') return value ? 'Zaakceptowane' : '';
  if (!value) return '';
  const labels = choices[name];
  const items = Array.isArray(value) ? value : [value];
  return items.map((item) => labels?.[item] ?? item.trim()).join(', ');
}

export function summaryRows(
  values: Partial<ConsultationValues>,
  step: number,
): SummaryRow[] {
  return (stepFields[step] ?? []).map((name) => ({
    name,
    label: fieldLabels[name],
    value: answerText(values, name),
  }));
}

/** Plain text version of the summary for the clipboard. */
export function summaryText(values: Partial<ConsultationValues>): string {
  const sections = stepFields.map((_, step) => {
    const rows = summaryRows(values, step).map(
      ({ label, value }) => `${label}: ${value || emptyAnswer}`,
    );
    return [consultationSteps[step]?.name, ...rows].join('\n');
  });
  return ['Konsultacja, FORMA Studio', ...sections].join('\n\n');
}
