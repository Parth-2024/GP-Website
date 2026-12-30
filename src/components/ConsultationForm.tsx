"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SERVICES, isValidServiceSlug } from "@/data/services";
import { SITE } from "@/data/site";
import { formatReadableDate, getTodayISTString } from "@/lib/utils";
import { consultationSchema, type ConsultationSchemaInput } from "@/lib/validation";
import { TIME_SLOTS, type ConsultationApiResponse } from "@/types";

type FieldName = keyof ConsultationSchemaInput;

export function ConsultationForm() {
  const wanted = useSearchParams().get("service") ?? "";
  const [sent, setSent] = useState<ConsultationSchemaInput | null>(null);
  const [failure, setFailure] = useState("");
  const [today, setToday] = useState<string>();
  const done = useRef<HTMLHeadingElement>(null);

  const { register, handleSubmit, setError, reset, formState: { errors, isSubmitting } } = useForm<ConsultationSchemaInput>({
    resolver: zodResolver(consultationSchema),
    defaultValues: { fullName: "", email: "", company: "", phone: "", preferredDate: "", requirements: "", website: "", ...(isValidServiceSlug(wanted) && { service: wanted }) },
  });

  // The page is prerendered, so "today" has to come from the visitor's visit.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setToday(getTodayISTString()), []);
  useEffect(() => { if (sent) done.current?.focus(); }, [sent]);

  const submit = async (values: ConsultationSchemaInput) => {
    setFailure("");
    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as ConsultationApiResponse;
      if (result.success) {
        setSent(values);
        reset();
        return;
      }
      for (const [field, messages] of Object.entries(result.fieldErrors ?? {})) {
        setError(field as FieldName, { message: messages[0] });
      }
      setFailure(result.message);
    } catch {
      setFailure("We could not reach the server. Check your connection and try again.");
    }
  };

  if (sent) {
    return (
      <div className="cut border border-line bg-panel p-8 md:p-12">
        <h2 ref={done} tabIndex={-1} className="title outline-none">We have your request</h2>
        <p className="mt-5 max-w-[52ch] text-lg">
          You asked for {formatReadableDate(sent.preferredDate)}, {sent.preferredTime} IST. This is not a booking yet: we will email {sent.email} to confirm the appointment.
        </p>
        <button type="button" onClick={() => setSent(null)} className="cut mt-8 min-h-12 border border-ink/45 px-6 font-semibold hover:border-ink">
          Send another request
        </button>
      </div>
    );
  }

  /** Wiring shared by every text control. */
  const control = (name: FieldName) => ({
    ...register(name),
    id: name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: "field cut-sm",
  });
  const error = (name: FieldName) =>
    errors[name] && <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-[#b3261e]">{errors[name].message}</p>;

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="space-y-12">
      <fieldset aria-describedby={errors.service ? "service-error" : undefined}>
        <legend className="text-2xl font-semibold">What do you need help with?</legend>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <label key={s.slug} className="cut relative flex cursor-pointer flex-col border border-line bg-panel p-4 transition-colors hover:border-ink has-checked:border-navy has-checked:bg-navy has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-accent">
              <input type="radio" value={s.slug} {...register("service")} className="absolute opacity-0" />
              <span className="font-semibold">{s.title}</span>
              <span className="text-sm opacity-85">{s.tagline}</span>
            </label>
          ))}
        </div>
        {error("service")}
      </fieldset>

      <fieldset>
        <legend className="text-2xl font-semibold">When suits you?</legend>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field name="preferredDate" label="Preferred date" error={error("preferredDate")}>
            <input type="date" min={today} {...control("preferredDate")} />
          </Field>
          <Field name="preferredTime" label="Time window (IST)" error={error("preferredTime")}>
            <select defaultValue="" {...control("preferredTime")}>
              <option value="" disabled>Choose a window</option>
              {TIME_SLOTS.map((slot) => <option key={slot}>{slot}</option>)}
            </select>
          </Field>
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-2xl font-semibold">About you and the project</legend>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field name="fullName" label="Full name" error={error("fullName")}>
            <input autoComplete="name" {...control("fullName")} />
          </Field>
          <Field name="email" label="Email" error={error("email")}>
            <input type="email" autoComplete="email" {...control("email")} />
          </Field>
          <Field name="company" label="Company (optional)" error={error("company")}>
            <input autoComplete="organization" {...control("company")} />
          </Field>
          <Field name="phone" label="Phone (optional)" error={error("phone")}>
            <input type="tel" autoComplete="tel" {...control("phone")} />
          </Field>
          <div className="sm:col-span-2">
            <Field name="requirements" label="What are you looking to build or improve?" error={error("requirements")}>
              <textarea rows={6} {...control("requirements")} />
            </Field>
          </div>
        </div>
        {/* Left empty by people, filled in by bots */}
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label>Website <input tabIndex={-1} autoComplete="off" {...register("website")} /></label>
        </div>
      </fieldset>

      <div>
        <div role="alert">
          {failure && (
            <p className="cut mb-5 border border-[#b3261e] bg-white p-4">
              {failure} You can also email <a className="font-semibold underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </p>
          )}
        </div>
        <button type="submit" disabled={isSubmitting} className="cut min-h-14 w-full bg-(--button) px-8 font-semibold text-(--button-ink) transition-colors hover:bg-accent disabled:cursor-wait disabled:opacity-70 sm:w-auto">
          {isSubmitting ? "Sending your request…" : "Request a consultation"}
        </button>
        <p className="mt-4 text-sm text-soft">
          We use your details only to answer this request. Read our <Link className="underlined" href="/privacy-policy">privacy policy</Link>.
        </p>
      </div>
    </form>
  );
}

function Field({ name, label, error, children }: { name: string; label: string; error: ReactNode; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block font-medium">{label}</label>
      {children}
      {error}
    </div>
  );
}
