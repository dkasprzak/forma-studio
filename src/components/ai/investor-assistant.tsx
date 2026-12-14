'use client';

import { type Ref, useEffect, useRef, useState } from 'react';
import { buttonBase } from '@/components/ui/button-link';
import { CopyButton } from '@/components/ui/copy-button';
import {
  assistantErrorSchema,
  type AssistantResponse,
  assistantResponseSchema,
} from '@/lib/assistant/schema';
import type { Answers } from '@/lib/consultation/schema';

type State =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; response: AssistantResponse };

const lists = [
  { key: 'needs', title: 'Twoje potrzeby' },
  { key: 'topics', title: 'Do omówienia podczas konsultacji' },
  { key: 'documents', title: 'Co przygotować' },
  { key: 'nextSteps', title: 'Kolejne kroki' },
] as const;

const modeNotes = {
  demo: 'Tryb demonstracyjny. Ten tekst powstał z twoich odpowiedzi według stałych reguł, bez udziału modelu AI.',
  ai: 'Ten tekst napisał model AI na podstawie twoich odpowiedzi. Może zawierać błędy.',
} as const;

const connectionError =
  'Nie ma połączenia z asystentem. Sprawdź połączenie z internetem i spróbuj ponownie.';

function briefText({ mode, result }: AssistantResponse): string {
  const sections = lists.map(({ key, title }) =>
    [title, ...result[key].map((item) => `- ${item}`)].join('\n'),
  );
  return [modeNotes[mode], `Wstępny brief\n${result.brief}`, ...sections].join(
    '\n\n',
  );
}

async function requestBrief(
  answers: Partial<Answers>,
  signal: AbortSignal,
): Promise<State> {
  const response = await fetch('/api/asystent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(answers),
    signal,
  });
  const body: unknown = await response.json();
  if (response.ok) {
    return { status: 'ready', response: assistantResponseSchema.parse(body) };
  }
  return { status: 'error', message: assistantErrorSchema.parse(body).error };
}

export function InvestorAssistant({
  getAnswers,
}: {
  getAnswers: () => Partial<Answers>;
}) {
  const [state, setState] = useState<State>({ status: 'idle' });
  const pending = useRef<AbortController>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const isLoading = state.status === 'loading';

  useEffect(() => () => pending.current?.abort(), []);

  useEffect(() => {
    if (state.status === 'ready') resultRef.current?.focus();
  }, [state.status]);

  const ask = async () => {
    if (isLoading) return;
    const controller = new AbortController();
    pending.current = controller;
    setState({ status: 'loading' });
    const next = await requestBrief(getAnswers(), controller.signal).catch(
      (): State => ({ status: 'error', message: connectionError }),
    );
    if (!controller.signal.aborted) setState(next);
  };

  return (
    <div className="max-w-4xl pb-6 lg:pt-2">
      {state.status === 'ready' ? (
        <Result response={state.response} headingRef={resultRef} />
      ) : (
        <>
          <div className="grid max-w-[60ch] gap-5">
            <p>
              Asystent przygotuje z trzech pierwszych kroków krótki brief oraz
              listy tematów do rozmowy i dokumentów do zebrania. Nie potrzebuje
              danych kontaktowych. Możesz go pominąć.
            </p>
            <p className="text-lupek">
              Jeśli model AI jest podłączony, odpowiedzi trafią do firmy
              Anthropic. Wynik nie jest poradą prawną ani konstrukcyjną, ani
              kosztorysem.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button
              type="button"
              onClick={ask}
              aria-disabled={isLoading}
              className={`${buttonBase} border-[1.5px] border-ziemia hover:bg-wapien aria-disabled:cursor-progress aria-disabled:border-lupek aria-disabled:text-lupek`}
            >
              {state.status === 'error'
                ? 'Spróbuj ponownie'
                : 'Przygotuj brief'}
            </button>
            <p role="status" className="text-lupek">
              {isLoading && 'Przygotowuję brief. Może to potrwać do minuty.'}
            </p>
          </div>
          <p role="alert" className="mt-4 max-w-[60ch] font-medium text-cegla">
            {state.status === 'error' && state.message}
          </p>
        </>
      )}
    </div>
  );
}

interface ResultProps {
  response: AssistantResponse;
  headingRef: Ref<HTMLHeadingElement>;
}

function Result({ response, headingRef }: ResultProps) {
  const { mode, result } = response;

  return (
    <div>
      <p className="max-w-[60ch] border-l-4 border-mech pl-4 font-medium">
        {modeNotes[mode]}
      </p>
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="mt-10 font-medium outline-none"
      >
        Wstępny brief
      </h3>
      <p className="mt-2 max-w-[60ch] type-lead wrap-anywhere">
        {result.brief}
      </p>
      <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2">
        {lists.map(({ key, title }) => (
          <div key={key}>
            <h3 className="font-medium">{title}</h3>
            <ul className="mt-2">
              {result[key].map((item, index) => (
                <li
                  key={index}
                  className="border-b border-linia py-3 wrap-anywhere"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="my-8 max-w-[60ch] text-lupek">
        Pytania o przepisy, konstrukcję i koszty omów z architektem,
        konstruktorem i urzędem.
      </p>
      <CopyButton getText={() => briefText(response)}>Skopiuj brief</CopyButton>
    </div>
  );
}
