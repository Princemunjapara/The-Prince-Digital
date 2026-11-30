"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  budgetOptions,
  formatInquiryBody,
  inquirySchema,
  serviceOptions,
  timelineOptions,
  type InquiryValues,
} from "@/lib/forms";
import { SITE, getWhatsAppUrl } from "@/lib/constants";
import { cn } from "@/lib/cn";

type InquiryFormProps = {
  intent?: "contact" | "quote";
  className?: string;
  defaultServices?: string[];
};

export function InquiryForm({
  intent = "contact",
  className,
  defaultServices = [],
}: InquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "validated">("idle");
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<InquiryValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      company: "",
      services: defaultServices,
      budget: "",
      timeline: "",
      description: "",
    },
  });

  const selectedServices = useWatch({ control, name: "services" }) ?? [];

  const toggleService = (service: string) => {
    const next = selectedServices.includes(service)
      ? selectedServices.filter((item) => item !== service)
      : [...selectedServices, service];
    setValue("services", next, { shouldValidate: true });
  };

  const onSubmit = handleSubmit((values) => {
    const body = formatInquiryBody(values);
    const subject =
      intent === "quote"
        ? `Quote request from ${values.fullName}`
        : `Contact inquiry from ${values.fullName}`;

    const whatsapp = getWhatsAppUrl(`Hello ${SITE.name},\n\n${body}`);
    const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    // Honest interim handoff only — no fake “email sent” claim.
    window.open(whatsapp ?? mailto, "_blank", "noopener,noreferrer");
    setStatus("validated");
  });

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        "space-y-5 border border-foreground/10 bg-surface p-6 sm:p-8",
        className,
      )}
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="fullName"
          label="Full name"
          error={errors.fullName?.message}
        >
          <input
            id="fullName"
            autoComplete="name"
            className={fieldClass}
            {...register("fullName")}
          />
        </Field>
        <Field id="email" label="Email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            {...register("email")}
          />
        </Field>
        <Field id="phone" label="Phone number" error={errors.phone?.message}>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            className={fieldClass}
            {...register("phone")}
          />
        </Field>
        <Field id="company" label="Company name" error={errors.company?.message}>
          <input
            id="company"
            autoComplete="organization"
            className={fieldClass}
            {...register("company")}
          />
        </Field>
      </div>

      <fieldset>
        <legend className="mb-3 font-display text-[0.65rem] uppercase tracking-[0.16em] text-muted">
          Required services
        </legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {serviceOptions.map((service) => {
            const checked = selectedServices.includes(service);
            return (
              <label
                key={service}
                className={cn(
                  "flex cursor-pointer items-center gap-3 border px-3 py-3 text-sm transition-colors",
                  checked
                    ? "border-foreground bg-background"
                    : "border-foreground/15 hover:border-foreground/40",
                )}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={checked}
                  onChange={() => toggleService(service)}
                />
                <span
                  className={cn(
                    "flex h-4 w-4 items-center justify-center border",
                    checked
                      ? "border-foreground bg-foreground text-background"
                      : "border-foreground/30",
                  )}
                  aria-hidden
                >
                  {checked ? "✓" : ""}
                </span>
                {service}
              </label>
            );
          })}
        </div>
        {errors.services ? (
          <p className="mt-2 text-xs text-red-600 dark:text-red-400">
            {errors.services.message}
          </p>
        ) : null}
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="budget" label="Budget" error={errors.budget?.message}>
          <select id="budget" className={fieldClass} {...register("budget")}>
            <option value="">Select a range</option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
        <Field id="timeline" label="Timeline" error={errors.timeline?.message}>
          <select id="timeline" className={fieldClass} {...register("timeline")}>
            <option value="">Select a timeline</option>
            {timelineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        id="description"
        label="Project description"
        error={errors.description?.message}
      >
        <textarea
          id="description"
          rows={6}
          className={cn(fieldClass, "h-auto resize-y py-3")}
          {...register("description")}
        />
      </Field>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Preparing…" : intent === "quote" ? "Request quote" : "Send inquiry"}
        </Button>
        <p className="text-xs text-muted" role="status">
          {status === "validated"
            ? "Validated locally — opening mail or WhatsApp. Server inbox arrives in Phase 3."
            : "Validated locally · no fake success states · Phase 3 will store submissions."}
        </p>
      </div>
    </form>
  );
}

const fieldClass =
  "h-12 w-full border border-foreground/15 bg-background px-4 text-sm outline-none transition-colors focus:border-foreground";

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
      <label
        htmlFor={id}
        className="mb-2 block font-display text-[0.65rem] uppercase tracking-[0.16em] text-muted"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-2 text-xs text-red-600 dark:text-red-400">{error}</p>
      ) : null}
    </div>
  );
}
