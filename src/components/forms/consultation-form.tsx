'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import * as m from 'motion/react-m';
import {
  Fragment,
  type Ref,
  type SubmitEvent,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { flushSync } from 'react-dom';
import { FormProvider, useForm } from 'react-hook-form';
import { InvestorAssistant } from '@/components/ai/investor-assistant';
import { StepFields } from '@/components/forms/step-fields';
import { buttonBase } from '@/components/ui/button-link';
import { CopyButton } from '@/components/ui/copy-button';
import { consultationSteps, emptyAnswer } from '@/data/consultation';
import { clearDraft, loadDraft, saveDraft } from '@/lib/consultation/draft';
import {
  type Answers,
  type ConsultationValues,
  consultationSchema,
  contactStep,
  emptyValues,
  firstInvalidStep,
  hasInvalidAnswers,
  pickAnswers,
  stepFields,
  summaryStep,
} from '@/lib/consultation/schema';
import {
  type SummaryRow,
  summaryRows,
  summaryText,
} from '@/lib/consultation/summary';

const textButton =
  'min-h-12 font-medium underline decoration-1 underline-offset-[0.3em] hover:decoration-2';

const subscribeToNothing = () => () => {};

/**
 * The server renders an empty first step. In the browser the form starts
 * again with the answers saved in this tab.
 */
export function ConsultationForm() {
  const inBrowser = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );
  const [round, setRound] = useState(0);

  const startOver = () => {
    clearDraft();
    setRound(round + 1);
  };

  return (
    <ConsultationSteps
      key={inBrowser ? round : 'server'}
      inBrowser={inBrowser}
      focusOnStart={round > 0}
      onStartOver={startOver}
    />
  );
}

interface ConsultationStepsProps {
  inBrowser: boolean;
  focusOnStart: boolean;
  onStartOver: () => void;
}

function ConsultationSteps({
  inBrowser,
  focusOnStart,
  onStartOver,
}: ConsultationStepsProps) {
  const [draft] = useState(() =>
    inBrowser ? loadDraft() : { answers: {}, step: 0 },
  );
  const [step, setStep] = useState(draft.step);
  const [reached, setReached] = useState(draft.step);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const assistantRef = useRef<HTMLHeadingElement>(null);
  const focusTarget = useRef<'step' | 'assistant' | null>(
    focusOnStart ? 'step' : null,
  );

  const form = useForm({
    resolver: zodResolver(consultationSchema),
    defaultValues: { ...emptyValues, ...draft.answers },
  });
  const { getValues, subscribe, trigger } = form;
  const isSummary = step === summaryStep;

  useEffect(
    () =>
      subscribe({
        formState: { values: true },
        callback: ({ values }) => saveDraft(values, step),
      }),
    [subscribe, step],
  );

  useEffect(() => {
    if (!focusTarget.current) return;
    const heading =
      (focusTarget.current === 'assistant' ? assistantRef : headingRef)
        .current ?? headingRef.current;
    focusTarget.current = null;
    heading?.focus({ preventScroll: true });
    heading?.closest('li')?.scrollIntoView({ block: 'start' });
  }, [step]);

  const goTo = (target: number, focus: 'step' | 'assistant' = 'step') => {
    focusTarget.current = focus;
    setStep(target);
    setReached((current) => Math.max(current, target));
    saveDraft(getValues(), target);
  };

  const submitStep = async (event: SubmitEvent) => {
    event.preventDefault();
    if (!(await trigger(stepFields[step], { shouldFocus: true }))) return;
    const target = reached === summaryStep ? summaryStep : step + 1;
    const invalid = target === summaryStep ? firstInvalidStep(getValues()) : -1;
    if (invalid === -1) {
      // The assistant opens right above the contact step, so show it first.
      goTo(target, target === contactStep ? 'assistant' : 'step');
    } else {
      goTo(invalid);
      await trigger(stepFields[invalid]);
    }
  };

  // Answers cannot change while the assistant is open, so its result stays
  // valid. Editing one of the first three steps closes it.
  const hasAssistant = step >= contactStep && !hasInvalidAnswers(getValues());

  return (
    <FormProvider {...form}>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <ol className="shell">
            {consultationSteps.map(({ name, text }, index) => {
              const isCurrent = index === step;
              // The summary has no answers of its own to show or edit.
              const isFilled =
                !isCurrent && index <= reached && index !== summaryStep;
              return (
                <Fragment key={name}>
                  {index === contactStep && (
                    <AssistantRow
                      isOpen={hasAssistant}
                      headingRef={assistantRef}
                      getAnswers={() => pickAnswers(getValues())}
                    />
                  )}
                  <li
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`relative grid-forma scroll-mt-4 items-start gap-y-3 border-t py-6 last:border-b lg:py-8 ${
                      isCurrent ? 'border-ziemia' : 'border-linia'
                    }`}
                  >
                    <div className="col-span-full lg:col-span-4">
                      <h2
                        ref={isCurrent ? headingRef : undefined}
                        tabIndex={isCurrent ? -1 : undefined}
                        className="type-item outline-none"
                      >
                        <span
                          aria-hidden="true"
                          className="mr-2 inline-block w-5 tabular text-lupek lg:mr-5"
                        >
                          {index + 1}
                        </span>
                        {name}
                      </h2>
                      {isCurrent && <Progress step={index} />}
                    </div>

                    <div className="col-span-full lg:col-span-8">
                      {isFilled && (
                        <FilledStep
                          rows={summaryRows(getValues(), index)}
                          detailed={isSummary}
                          stepName={name}
                          onEdit={() => goTo(index)}
                        />
                      )}
                      {!isCurrent && !isFilled && (
                        <p className="text-lupek lg:py-2">{text}</p>
                      )}
                      {isCurrent && (
                        <m.div
                          initial={
                            index === draft.step ? false : { opacity: 0 }
                          }
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                          className="pt-4 lg:pt-0"
                        >
                          {isSummary ? (
                            <Summary
                              getValues={getValues}
                              onStartOver={onStartOver}
                            />
                          ) : (
                            <form
                              noValidate
                              onSubmit={submitStep}
                              className="grid max-w-4xl gap-10"
                            >
                              <StepFields step={index} />
                              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pb-6">
                                <button
                                  type="submit"
                                  disabled={!inBrowser}
                                  className={`${buttonBase} bg-ziemia text-mgla hover:bg-mech`}
                                >
                                  {reached === summaryStep
                                    ? 'Wróć do podsumowania'
                                    : 'Dalej'}
                                </button>
                                {index > 0 && reached !== summaryStep && (
                                  <button
                                    type="button"
                                    onClick={() => goTo(index - 1)}
                                    className={textButton}
                                  >
                                    Wstecz
                                  </button>
                                )}
                              </div>
                            </form>
                          )}
                        </m.div>
                      )}
                    </div>
                  </li>
                </Fragment>
              );
            })}
          </ol>
        </MotionConfig>
      </LazyMotion>
    </FormProvider>
  );
}

interface AssistantRowProps {
  isOpen: boolean;
  headingRef: Ref<HTMLHeadingElement>;
  getAnswers: () => Partial<Answers>;
}

/** Optional, so it has no number. It needs only the first three steps. */
function AssistantRow({ isOpen, headingRef, getAnswers }: AssistantRowProps) {
  return (
    <li className="grid-forma scroll-mt-4 items-start gap-y-3 border-t border-linia py-6 lg:py-8">
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="col-span-full type-item outline-none lg:col-span-4 lg:pl-10"
      >
        Asystent inwestora
      </h2>
      <div className="col-span-full lg:col-span-8">
        {isOpen ? (
          <InvestorAssistant getAnswers={getAnswers} />
        ) : (
          <p className="text-lupek lg:py-2">
            Po trzech krokach ułoży z odpowiedzi brief. Nie potrzebuje do tego
            danych kontaktowych.
          </p>
        )}
      </div>
    </li>
  );
}

function Progress({ step }: { step: number }) {
  return (
    <div className="mt-4 max-w-56 lg:ml-10">
      <p className="tabular text-lupek">
        Krok {step + 1} z {consultationSteps.length}
      </p>
      <div aria-hidden="true" className="mt-2 flex gap-1">
        {consultationSteps.map(({ name }, index) => (
          <span
            key={name}
            className={`h-1 grow ${index <= step ? 'bg-mech' : 'bg-linia'}`}
          />
        ))}
      </div>
    </div>
  );
}

interface FilledStepProps {
  rows: readonly SummaryRow[];
  detailed: boolean;
  stepName: string;
  onEdit: () => void;
}

/** A closed step: its answers in full in the summary, otherwise one line. */
function FilledStep({ rows, detailed, stepName, onEdit }: FilledStepProps) {
  const answered = rows.filter(({ value }) => value).length;
  const [first] = rows;

  return (
    <div className="flex items-start justify-between gap-6">
      {detailed ? (
        <dl className="grid min-w-0 grow gap-x-6 gap-y-5 sm:grid-cols-2">
          {rows.map(({ name, label, value }) => (
            <div
              key={name}
              className={
                name === 'needs' || name === 'extra' ? 'sm:col-span-2' : ''
              }
            >
              <dt
                className={
                  // The step heading already names its only question.
                  rows.length === 1 ? 'sr-only' : 'type-note text-lupek'
                }
              >
                {label}
              </dt>
              <dd
                className={`max-w-[60ch] wrap-anywhere whitespace-pre-line ${value ? '' : 'text-lupek'}`}
              >
                {value || emptyAnswer}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="py-2">
          {rows.length === 1 && first
            ? first.value || emptyAnswer
            : `Odpowiedzi: ${answered} z ${rows.length}`}
        </p>
      )}
      <button
        type="button"
        onClick={onEdit}
        aria-label={`Zmień: ${stepName}`}
        className={`absolute top-3.5 right-0 shrink-0 lg:static ${textButton} ${detailed ? 'lg:-mt-2' : 'lg:-mt-1'}`}
      >
        Zmień
      </button>
    </div>
  );
}

interface SummaryProps {
  getValues: () => Partial<ConsultationValues>;
  onStartOver: () => void;
}

function Summary({ getValues, onStartOver }: SummaryProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const clearRef = useRef<HTMLButtonElement>(null);
  const keepRef = useRef<HTMLButtonElement>(null);

  // The focused button disappears, so move focus to the safe choice.
  useEffect(() => {
    if (isConfirming) keepRef.current?.focus();
  }, [isConfirming]);

  const keepAnswers = () => {
    flushSync(() => setIsConfirming(false));
    clearRef.current?.focus();
  };

  return (
    <div className="grid max-w-4xl gap-10 pb-6">
      <div className="grid max-w-[60ch] gap-5">
        <p className="type-lead">
          Niczego nie wysłaliśmy. FORMA Studio jest projektem koncepcyjnym, więc
          formularz kończy się tutaj.
        </p>
        <p>
          Podsumowanie możesz skopiować i wykorzystać w rozmowie z prawdziwą
          pracownią.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
        <CopyButton getText={() => summaryText(getValues())}>
          Skopiuj podsumowanie
        </CopyButton>
        {!isConfirming && (
          <button
            ref={clearRef}
            type="button"
            onClick={() => setIsConfirming(true)}
            className={textButton}
          >
            Wyczyść odpowiedzi
          </button>
        )}
      </div>
      {isConfirming && (
        <div
          role="group"
          aria-labelledby="clear-question"
          className="border-t border-linia pt-6"
        >
          <p id="clear-question">
            Usuniemy wszystkie odpowiedzi i dane kontaktowe. Nie da się ich
            odzyskać.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3">
            <button
              type="button"
              onClick={onStartOver}
              className={`${buttonBase} border-[1.5px] border-ziemia hover:bg-wapien`}
            >
              Usuń odpowiedzi
            </button>
            <button
              ref={keepRef}
              type="button"
              onClick={keepAnswers}
              className={textButton}
            >
              Zostaw
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
