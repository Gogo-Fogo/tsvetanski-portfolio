"use client";

import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { CONTACT_EMAIL } from "@/content/contact";

type ContactFormValues = {
  topic: string;
  message: string;
};

const fieldClass =
  "min-h-11 min-w-0 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-base text-[var(--foreground)] transition-colors focus:border-[var(--ui-strong)] aria-[invalid=true]:border-red-500";
const labelClass = "text-sm font-medium text-[var(--foreground)]";
const errorClass = "text-sm text-red-600 dark:text-red-400";

/** Builds an email draft in the visitor's mail app; nothing is sent from the site. */
export default function ContactFormPreview() {
  const id = useId();
  const [attempted, setAttempted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    defaultValues: { topic: "A role or interview", message: "" },
  });

  const onSubmit = handleSubmit((values) => {
    const subject = `[Portfolio] ${values.topic}`;
    const body = values.message.trim();
    setAttempted(true);
    window.location.assign(`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  });

  return (
    <form onSubmit={onSubmit} className="grid min-w-0 gap-4" noValidate>
      <label className="grid gap-1.5">
        <span className={labelClass}>Topic</span>
        <select className={fieldClass} {...register("topic")}>
          <option>A role or interview</option>
          <option>XR + Simulation</option>
          <option>Gameplay Systems</option>
          <option>Tools & AI</option>
          <option>Creative</option>
          <option>Something else</option>
        </select>
      </label>

      <div className="grid gap-1.5">
        <label htmlFor={`${id}-message`} className={labelClass}>Message</label>
        {errors.message && (
          <span role="alert" id={`${id}-message-error`} className={errorClass}>{errors.message.message}</span>
        )}
        <textarea
          id={`${id}-message`}
          rows={4}
          className={fieldClass}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? `${id}-message-error` : undefined}
          {...register("message", { validate: (value) => !!value.trim() || "Add a short message." })}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center rounded-[var(--radius-sm)] bg-[var(--brand-orange)] px-5 text-sm font-semibold text-[var(--brand-on-orange)] transition-shadow hover:shadow-[0_0_0_4px_color-mix(in_srgb,var(--brand-orange)_25%,transparent)]"
        >
          Open email draft
        </button>
        <span className="text-sm text-[var(--muted)]" role="status">
          {attempted ? "If your email app didn’t open, copy the address above." : "Review and send in your email app."}
        </span>
      </div>
    </form>
  );
}
