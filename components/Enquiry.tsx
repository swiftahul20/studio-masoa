"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import type { FormEvent } from "react";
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

const services = ["Brand strategy", "Content", "Social media", "Campaigns"];

export function Enquiry() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const reduceMotion = useReducedMotion();

  function updateField(field: keyof EnquiryValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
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
      className="enquiry-section bg-sage"
      aria-labelledby="enquiry-heading"
    >
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 sm:px-8 md:grid-cols-[0.7fr_1.3fr] md:py-28">
        <p className="font-accent text-sm uppercase tracking-[0.08em]">
          03 / Enquiry
        </p>
        <div className="min-w-0">
          <h2
            id="enquiry-heading"
            className="h2-editorial font-lovelace text-[clamp(2.25rem,11vw,3rem)] sm:text-5xl md:text-7xl"
          >
            A note to studioMASOA
          </h2>
          <AnimatePresence mode="wait" initial={false}>
            {submitted ? (
              <m.div
                key="enquiry-success"
                className="enquiry-thanks"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
                role="status"
                aria-live="polite"
              >
                <h3 className="font-lovelace">Thank you for writing.</h3>
                <p>This is a demo. Your enquiry has not been sent.</p>
              </m.div>
            ) : (
              <m.form
                key="enquiry-form"
                ref={formRef}
                className="enquiry-form"
                noValidate
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
              >
                <p className="enquiry-sentence">
                  Hi studioMASOA, my name is
                  <span className="enquiry-answer">
                    <label className="sr-only" htmlFor="name">
                      Your name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      onChange={(event) =>
                        updateField("name", event.target.value)
                      }
                    />
                    {errors.name && (
                      <span id="name-error" className="letter-error" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </span>
                </p>

                <p className="enquiry-sentence">
                  And I’m from
                  <span className="enquiry-answer">
                    <label className="sr-only" htmlFor="brand">
                      Brand, optional
                    </label>
                    <input
                      id="brand"
                      name="brand"
                      type="text"
                      autoComplete="organization"
                      value={values.brand}
                      onChange={(event) =>
                        updateField("brand", event.target.value)
                      }
                    />
                    <span className="enquiry-optional">optional</span>
                  </span>
                </p>

                <p className="enquiry-sentence enquiry-service-prompt">
                  I’d love some help with
                </p>
                <fieldset
                  className="service-options"
                  role="radiogroup"
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={
                    errors.service ? "service-error" : undefined
                  }
                >
                  <legend className="sr-only">Choose a service</legend>
                  {services.map((service, index) => (
                    <label className="service-option" key={service}>
                      <input
                        className="service-radio sr-only"
                        type="radio"
                        id={`service-${index}`}
                        name="service"
                        value={service}
                        required
                        checked={values.service === service}
                        onChange={(event) =>
                          updateField("service", event.target.value)
                        }
                      />
                      <span className="service-option-label">
                        <span className="service-option-dot" aria-hidden="true" />
                        {service}
                      </span>
                    </label>
                  ))}
                </fieldset>
                {errors.service && (
                  <p id="service-error" className="letter-error" role="alert">
                    {errors.service}
                  </p>
                )}

                <p className="enquiry-sentence enquiry-message-prompt">
                  Here’s a bit more:
                </p>
                <div className="enquiry-answer enquiry-message-answer">
                  <label className="sr-only" htmlFor="message">
                    A bit more about your enquiry
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={2}
                    required
                    value={values.message}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                    onChange={(event) =>
                      updateField("message", event.target.value)
                    }
                  />
                  {errors.message && (
                    <span
                      id="message-error"
                      className="letter-error"
                      role="alert"
                    >
                      {errors.message}
                    </span>
                  )}
                </div>

                <p className="enquiry-sentence enquiry-email-line">
                  You can reach me at
                  <span className="enquiry-answer">
                    <label className="sr-only" htmlFor="email">
                      Your email address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "email-error" : undefined
                      }
                      onChange={(event) =>
                        updateField("email", event.target.value)
                      }
                    />
                    {errors.email && (
                      <span
                        id="email-error"
                        className="letter-error"
                        role="alert"
                      >
                        {errors.email}
                      </span>
                    )}
                  </span>
                </p>

                <div className="enquiry-actions">
                  <button className="submit-button enquiry-submit" type="submit">
                    Send <span aria-hidden="true">•</span>
                  </button>
                </div>
              </m.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
