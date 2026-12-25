"use client";

import { FormEvent, useRef, useState } from "react";
import {
  EnquiryErrors,
  EnquiryValues,
  validateEnquiry,
} from "@/lib/validate";

const initialValues: EnquiryValues = {
  name: "",
  email: "",
  brand: "",
  service: "",
  message: "",
};

export function Enquiry() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  function updateField(
    field: keyof EnquiryValues,
    value: string,
  ) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitted(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateEnquiry(values);
    setErrors(nextErrors);

    const firstError = (
      ["name", "email", "service", "message"] as const
    ).find((field) => nextErrors[field]);

    if (firstError) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstError}"]`)
        ?.focus();
      return;
    }

    setSubmitted(true);
  }

  return (
    <section
      id="enquiry"
      className="bg-blue"
      aria-labelledby="enquiry-heading"
    >
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 sm:px-8 md:grid-cols-[0.7fr_1.3fr] md:py-28">
        <p className="font-accent text-sm uppercase tracking-[0.08em]">
          03 / Enquiry
        </p>
        <div>
          <h2 id="enquiry-heading" className="h2-editorial font-lovelace text-5xl md:text-7xl">
            Start a conversation
          </h2>
          <form
            ref={formRef}
            className="mt-10 max-w-2xl"
            noValidate
            onSubmit={handleSubmit}
          >
            <div className="grid gap-6 md:grid-cols-2">
              <div className="form-field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  onChange={(event) => updateField("name", event.target.value)}
                />
                {errors.name && (
                  <p id="name-error" className="field-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={values.email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  onChange={(event) => updateField("email", event.target.value)}
                />
                {errors.email && (
                  <p id="email-error" className="field-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="brand">Brand <span>(optional)</span></label>
                <input
                  id="brand"
                  name="brand"
                  type="text"
                  autoComplete="organization"
                  value={values.brand}
                  onChange={(event) => updateField("brand", event.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="service">Service</label>
                <select
                  id="service"
                  name="service"
                  value={values.service}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? "service-error" : undefined}
                  onChange={(event) => updateField("service", event.target.value)}
                >
                  <option value="">Choose a service</option>
                  <option value="Brand strategy">Brand strategy</option>
                  <option value="Content">Content</option>
                  <option value="Social media">Social media</option>
                  <option value="Campaigns">Campaigns</option>
                </select>
                {errors.service && (
                  <p id="service-error" className="field-error" role="alert">
                    {errors.service}
                  </p>
                )}
              </div>

              <div className="form-field md:col-span-2">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={values.message}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  onChange={(event) => updateField("message", event.target.value)}
                />
                {errors.message && (
                  <p id="message-error" className="field-error" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>
            </div>

            <button className="submit-button" type="submit">
              Submit demo enquiry
            </button>

            {submitted && (
              <p className="demo-confirmation" role="status" aria-live="polite">
                Demo confirmation: your enquiry passed validation. Nothing was sent.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
