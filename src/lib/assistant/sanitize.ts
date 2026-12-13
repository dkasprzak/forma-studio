import type { Answers } from '@/lib/consultation/schema';

const emailPattern = /[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>().,;]+/g;
const phonePattern = /(?:\+|\b)\d(?:[\s().-]{0,2}\d){8,14}\b/g;

function removeContactDetails(value: string): string {
  return value
    .replace(emailPattern, '[usunięto e-mail]')
    .replace(phonePattern, '[usunięto telefon]');
}

/** People write contact details in open questions too. Remove them there. */
export function sanitizeAnswers(answers: Answers): Answers {
  return {
    ...answers,
    location: removeContactDetails(answers.location),
    needs: removeContactDetails(answers.needs),
    extra: removeContactDetails(answers.extra),
  };
}
