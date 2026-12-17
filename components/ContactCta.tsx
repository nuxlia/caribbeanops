"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { assets } from "@/lib/assets";
import { fieldClass, primaryButtonClass } from "@/lib/classes";

type FormState = {
  name: string;
  company: string;
  email: string;
  message: string;
};

const empty: FormState = { name: "", company: "", email: "", message: "" };

export function ContactCta() {
  const [values, setValues] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  function update(key: keyof FormState, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Partial<FormState> = {};
    if (values.name.trim().length < 2) next.name = "Enter your name.";
    if (values.company.trim().length < 2) next.company = "Enter your company.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = "Enter a valid email.";
    if (values.message.trim().length < 10) next.message = "Tell us a little about the manual work.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitted({
      name: values.name.trim(),
      company: values.company.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    });
  }

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden">
      <div className="absolute inset-0">
        <Image src={assets.wave} alt="" fill sizes="100vw" className="object-cover opacity-50" />
        <Image
          src={assets.cta}
          alt="CaribbeanOPS wave mark"
          fill
          sizes="100vw"
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/88 to-navy/25" />
      </div>
      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-start">
        <div>
          <h2 className="max-w-xl text-4xl font-semibold tracking-tight md:text-5xl">
            Ready to eliminate manual work?
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
            Book a 30-minute consultation at your office in Curaçao.
          </p>
        </div>
        {submitted ? (
          <div role="status" className="rounded-3xl border border-accent/30 bg-navy/80 p-6 backdrop-blur-md md:p-8">
            <p className="text-sm font-semibold tracking-wide text-accent uppercase">Request received</p>
            <h3 className="mt-3 text-2xl font-semibold">Thank you, {submitted.name}.</h3>
            <p className="mt-3 leading-relaxed text-muted">
              We will use {submitted.email} to schedule a 30-minute consultation at {submitted.company}&apos;s office in Curaçao.
            </p>
            <p className="mt-4 text-sm text-muted">
              This preview keeps the request on this page. It is not sent to a server yet.
            </p>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            noValidate
            className="rounded-3xl border border-white/10 bg-navy/80 p-6 backdrop-blur-md md:p-8"
          >
            <div className="grid gap-4">
              <Field label="Name" error={errors.name} id="consult-name">
                <input
                  id="consult-name"
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  onChange={(event) => update("name", event.target.value)}
                  className={fieldClass}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "consult-name-error" : undefined}
                />
              </Field>
              <Field label="Company" error={errors.company} id="consult-company">
                <input
                  id="consult-company"
                  name="company"
                  autoComplete="organization"
                  value={values.company}
                  onChange={(event) => update("company", event.target.value)}
                  className={fieldClass}
                  aria-invalid={Boolean(errors.company)}
                  aria-describedby={errors.company ? "consult-company-error" : undefined}
                />
              </Field>
              <Field label="Email" error={errors.email} id="consult-email">
                <input
                  id="consult-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(event) => update("email", event.target.value)}
                  className={fieldClass}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "consult-email-error" : undefined}
                />
              </Field>
              <Field label="Message" error={errors.message} id="consult-message">
                <textarea
                  id="consult-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={(event) => update("message", event.target.value)}
                  className={fieldClass}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "consult-message-error" : undefined}
                />
              </Field>
            </div>
            <button type="submit" className={`${primaryButtonClass} mt-6 w-full sm:w-auto`}>
              Request Consultation
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm text-muted">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-rose-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}
