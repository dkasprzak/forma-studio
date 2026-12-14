import Link from 'next/link';
import {
  ChoiceField,
  ConsentField,
  TextField,
} from '@/components/forms/fields';
import {
  budgetOptions,
  fieldLabels,
  materialOptions,
  plotOptions,
  projectTypes,
  styleOptions,
  timelineOptions,
} from '@/data/consultation';

const optionalNote = (
  <p className="text-lupek">
    Odpowiedz na te pytania, na które możesz. Pozostałe zostaw puste.
  </p>
);

function ProjectTypeFields() {
  return (
    <ChoiceField
      name="projectType"
      legend={fieldLabels.projectType}
      options={projectTypes}
      required
      hideLegend
    />
  );
}

function InvestmentFields() {
  return (
    <>
      {optionalNote}
      <div className="grid items-start gap-x-6 gap-y-10 sm:grid-cols-2">
        <TextField
          name="location"
          label={fieldLabels.location}
          hint="Wystarczy miejscowość lub gmina."
        />
        <TextField
          name="area"
          label={fieldLabels.area}
          hint="Może być przybliżona."
          inputMode="decimal"
        />
      </div>
      <ChoiceField
        name="plot"
        legend="Czy masz już działkę albo budynek?"
        options={plotOptions}
      />
      <ChoiceField
        name="budget"
        legend={fieldLabels.budget}
        options={budgetOptions}
      />
      <ChoiceField
        name="timeline"
        legend={fieldLabels.timeline}
        options={timelineOptions}
      />
    </>
  );
}

function PreferenceFields() {
  return (
    <>
      {optionalNote}
      <ChoiceField
        name="style"
        legend={fieldLabels.style}
        options={styleOptions}
      />
      <TextField
        name="users"
        label={fieldLabels.users}
        hint="Domownicy albo osoby, które będą w budynku jednocześnie."
        inputMode="numeric"
      />
      <TextField
        name="needs"
        label={fieldLabels.needs}
        hint="Na przykład: dwa pokoje do pracy, warsztat, wejście bez schodów. Do 600 znaków."
        multiline
      />
      <ChoiceField
        name="materials"
        legend={fieldLabels.materials}
        options={materialOptions}
        hint="Możesz zaznaczyć kilka."
        multiple
      />
      <TextField
        name="extra"
        label={fieldLabels.extra}
        hint="Ograniczenia działki, zwierzęta, sprzęt, plany na później. Do 600 znaków."
        multiline
      />
    </>
  );
}

function ContactFields() {
  return (
    <>
      <p className="text-lupek">
        To wersja demonstracyjna i nikt nie odpisze, więc możesz wpisać zmyślone
        dane.
      </p>
      <TextField
        name="name"
        label={fieldLabels.name}
        autoComplete="name"
        required
      />
      <div className="grid items-start gap-x-6 gap-y-10 sm:grid-cols-2">
        <TextField
          name="email"
          label={fieldLabels.email}
          type="email"
          autoComplete="email"
          required
        />
        <TextField
          name="phone"
          label={`${fieldLabels.phone} (opcjonalnie)`}
          type="tel"
          autoComplete="tel"
        />
      </div>
      <ConsentField name="consent">
        Wiem, że dane kontaktowe zostają w tej karcie przeglądarki i znikną po
        jej odświeżeniu. Szczegóły są w{'\u00a0'}
        <Link
          href="/polityka-prywatnosci"
          target="_blank"
          className="link-line"
        >
          polityce prywatności (nowa karta)
        </Link>
        .
      </ConsentField>
    </>
  );
}

const steps = [
  ProjectTypeFields,
  InvestmentFields,
  PreferenceFields,
  ContactFields,
];

export function StepFields({ step }: { step: number }) {
  const Fields = steps[step];
  return Fields ? <Fields /> : null;
}
