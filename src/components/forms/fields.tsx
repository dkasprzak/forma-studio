'use client';

import type { HTMLInputTypeAttribute, ReactNode } from 'react';
import { type RegisterOptions, useFormContext } from 'react-hook-form';
import type { ConsultationValues, FieldName } from '@/lib/consultation/schema';

/**
 * Registers a field. Errors appear after "Dalej" and, once visible, are
 * checked again on every change, so a corrected field clears at once.
 */
function useField(name: FieldName) {
  const { register, trigger, getFieldState, formState } =
    useFormContext<ConsultationValues>();
  const error = getFieldState(name, formState).error?.message;
  const options: RegisterOptions<ConsultationValues, FieldName> = {
    onChange: () => {
      if (error) void trigger(name);
    },
  };
  return { error, inputProps: register(name, options) };
}

function describedBy(name: string, hint: unknown, error: unknown) {
  return (
    [hint && `${name}-hint`, error && `${name}-error`]
      .filter(Boolean)
      .join(' ') || undefined
  );
}

function Hint({ name, children }: { name: string; children: ReactNode }) {
  return (
    <p id={`${name}-hint`} className="mt-1 type-note text-lupek">
      {children}
    </p>
  );
}

function FieldError({ name, message }: { name: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={`${name}-error`} className="mt-2 type-note font-medium text-cegla">
      {message}
    </p>
  );
}

interface TextFieldProps {
  name: FieldName;
  label: string;
  hint?: string;
  type?: HTMLInputTypeAttribute;
  inputMode?: 'numeric' | 'decimal';
  autoComplete?: string;
  required?: boolean;
  multiline?: boolean;
  className?: string;
}

export function TextField({
  name,
  label,
  hint,
  type = 'text',
  inputMode,
  autoComplete = 'off',
  required,
  multiline = false,
  className = '',
}: TextFieldProps) {
  const { error, inputProps } = useField(name);
  const shared = {
    ...inputProps,
    id: name,
    autoComplete,
    'aria-required': required,
    'aria-invalid': Boolean(error),
    'aria-describedby': describedBy(name, hint, error),
    className:
      'mt-3 block min-h-13 w-full border-b-[1.5px] border-lupek bg-wapien px-4 py-3 focus:border-mech aria-invalid:border-cegla',
  };

  return (
    <div className={className}>
      <label htmlFor={name} className="font-medium">
        {label}
      </label>
      {hint && <Hint name={name}>{hint}</Hint>}
      {multiline ? (
        <textarea {...shared} rows={4} />
      ) : (
        <input {...shared} type={type} inputMode={inputMode} />
      )}
      <FieldError name={name} message={error} />
    </div>
  );
}

const markerClass =
  'size-5 shrink-0 appearance-none border-[1.5px] border-lupek checked:border-mech checked:bg-mech checked:shadow-[inset_0_0_0_3px_var(--color-mgla)] forced-colors:appearance-auto';

interface ChoiceFieldProps {
  name: FieldName;
  legend: string;
  options: Readonly<Record<string, string>>;
  hint?: string;
  multiple?: boolean;
  required?: boolean;
  /** The step heading already names the only question of the step. */
  hideLegend?: boolean;
}

/** Full-width rows: round markers for one answer, square ones for many. */
export function ChoiceField({
  name,
  legend,
  options,
  hint,
  multiple = false,
  required,
  hideLegend = false,
}: ChoiceFieldProps) {
  const { error, inputProps } = useField(name);

  return (
    <fieldset
      role={multiple ? undefined : 'radiogroup'}
      aria-required={multiple ? undefined : required}
      aria-invalid={multiple ? undefined : Boolean(error)}
      aria-describedby={describedBy(name, hint, error)}
    >
      <legend className={hideLegend ? 'sr-only' : 'font-medium'}>
        {legend}
      </legend>
      {hint && <Hint name={name}>{hint}</Hint>}
      <div
        className={`grid gap-x-6 sm:grid-cols-2 ${hideLegend ? '' : 'mt-3'}`}
      >
        {Object.entries(options).map(([value, label]) => (
          <label
            key={value}
            className="flex min-h-13 items-center gap-4 border-b border-linia py-2 transition-colors duration-200 hover:border-lupek has-checked:border-mech"
          >
            <input
              {...inputProps}
              type={multiple ? 'checkbox' : 'radio'}
              value={value}
              className={`${markerClass} ${multiple ? '' : 'rounded-full'}`}
            />
            {label}
          </label>
        ))}
      </div>
      <FieldError name={name} message={error} />
    </fieldset>
  );
}

export function ConsentField({
  name,
  children,
}: {
  name: FieldName;
  children: ReactNode;
}) {
  const { error, inputProps } = useField(name);

  return (
    <div>
      <label className="flex min-h-13 items-start gap-4 py-2">
        <input
          {...inputProps}
          type="checkbox"
          aria-required
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy(name, undefined, error)}
          className={`mt-1 ${markerClass} aria-invalid:border-cegla`}
        />
        <span>{children}</span>
      </label>
      <FieldError name={name} message={error} />
    </div>
  );
}
