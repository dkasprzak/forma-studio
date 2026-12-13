import { createDemoBrief } from '@/lib/assistant/demo';
import { takeModelCall, takeRequest } from '@/lib/assistant/limits';
import { createModelBrief, describeError } from '@/lib/assistant/model';
import { sanitizeAnswers } from '@/lib/assistant/sanitize';
import type { AssistantResponse } from '@/lib/assistant/schema';
import { answersSchema } from '@/lib/consultation/schema';

export const maxDuration = 60;

const maxBodyLength = 8000;

function reply(body: AssistantResponse) {
  return Response.json(body, { headers: { 'Cache-Control': 'no-store' } });
}

function fail(status: number, error: string, headers?: HeadersInit) {
  return Response.json({ error }, { status, headers });
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

export async function POST(request: Request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') {
    return fail(403, 'Asystent działa tylko na tej stronie.');
  }
  if (Number(request.headers.get('content-length')) > maxBodyLength) {
    return fail(
      413,
      'Odpowiedzi są za długie. Skróć opisy i spróbuj ponownie.',
    );
  }

  // The hosting platform sets this header, so visitors cannot forge it there.
  const client =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const wait = takeRequest(client);
  if (wait > 0) {
    return fail(
      429,
      `Asystent przyjmuje 5 zapytań na 10 minut. Spróbuj ponownie za ${Math.ceil(wait / 60)} min.`,
      { 'Retry-After': String(wait) },
    );
  }

  const text = await request.text();
  if (text.length > maxBodyLength) {
    return fail(
      413,
      'Odpowiedzi są za długie. Skróć opisy i spróbuj ponownie.',
    );
  }
  const parsed = answersSchema.safeParse(parseJson(text));
  if (!parsed.success) {
    return fail(
      400,
      'Asystent nie może odczytać odpowiedzi. Sprawdź formularz i spróbuj ponownie.',
    );
  }

  const answers = sanitizeAnswers(parsed.data);
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey || !takeModelCall()) {
    return reply({ mode: 'demo', result: createDemoBrief(answers) });
  }

  try {
    return reply({
      mode: 'ai',
      result: await createModelBrief(answers, apiKey),
    });
  } catch (error) {
    console.error('Assistant request failed:', describeError(error));
    return fail(
      502,
      'Asystent nie przygotował odpowiedzi. Spróbuj ponownie za chwilę. Twoje odpowiedzi w formularzu zostały.',
    );
  }
}
