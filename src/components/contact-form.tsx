"use client";

import React, { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import posthog from "posthog-js";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const NightclubQueue = dynamic(
  () =>
    import("@/app/_components/queue/nightclub-queue").then(
      (m) => m.NightclubQueue,
    ),
  { ssr: false },
);

const FIELD =
  "rounded-inner bg-fog px-4 py-3 text-base placeholder:text-soft focus:outline-3 focus:outline-horn-blue";

interface FormData {
  name: string;
  company: string;
  email: string;
  whatsapp: string;
  message: string;
}

const INITIAL_FORM: FormData = {
  name: "",
  company: "",
  email: "",
  whatsapp: "",
  message: "",
};

function validateWhatsApp(value: string): string | null {
  if (!value) return null;
  if (!value.startsWith("+")) return "Must start with + (country code)";
  const digits = value.slice(1).replace(/\s/g, "");
  if (!/^\d{8,15}$/.test(digits))
    return "Enter 8–15 digits after the country code";
  return null;
}

export default function ContactForm({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [whatsappError, setWhatsappError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const isValid =
    form.name.trim() !== "" &&
    form.email.includes("@") &&
    form.message.trim() !== "" &&
    !whatsappError;

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setForm((prev) => ({ ...prev, [name]: value }));
      if (name === "whatsapp") {
        setWhatsappError(validateWhatsApp(value));
      }
      setSubmitError(null);
    },
    [],
  );

  const handleSubmit = useCallback(
    async (e?: React.FormEvent) => {
      e?.preventDefault();
      if (!isValid || submitting) return;

      setSubmitting(true);
      setSubmitError(null);

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || "Something went wrong");
        }

        posthog.capture("contact_form_submitted", {
          has_company: !!form.company,
          has_whatsapp: !!form.whatsapp,
        });
        setForm(INITIAL_FORM);
        setWhatsappError(null);
        setOpen(false);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to send message";
        posthog.capture("contact_form_error", { error_message: errorMessage });
        posthog.captureException(err);
        setSubmitError(errorMessage);
      } finally {
        setSubmitting(false);
      }
    },
    [form, isValid, submitting],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
        handleSubmit();
      }
    },
    [handleSubmit],
  );

  const handleOpenChange = useCallback((nextOpen: boolean) => {
    if (nextOpen) {
      posthog.capture("contact_form_opened");
    }
    setOpen(nextOpen);
  }, []);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-md overflow-y-auto rounded-[32px] border-0 bg-white p-6 text-black shadow-none sm:rounded-[32px] md:p-8">
        <DialogHeader className="text-left">
          <DialogTitle className="bit-m text-[40px] leading-10">
            Get in touch
          </DialogTitle>
          <DialogDescription className="text-base text-soft">
            Drop us a message and we&apos;ll get back to you.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="cf-name" className="text-sm font-medium">
              Full name *
            </label>
            <input
              id="cf-name"
              name="name"
              maxLength={200}
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              className={FIELD}
              placeholder="Ada Lovelace"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="cf-company" className="text-sm font-medium">
              Company
            </label>
            <input
              id="cf-company"
              name="company"
              maxLength={200}
              type="text"
              value={form.company}
              onChange={handleChange}
              className={FIELD}
              placeholder="Analytical Engine Inc."
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="cf-email" className="text-sm font-medium">
              Email *
            </label>
            <input
              id="cf-email"
              name="email"
              maxLength={320}
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className={FIELD}
              placeholder="ada@example.com"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="cf-whatsapp" className="text-sm font-medium">
              WhatsApp
            </label>
            <input
              id="cf-whatsapp"
              name="whatsapp"
              maxLength={40}
              type="tel"
              value={form.whatsapp}
              onChange={handleChange}
              className={FIELD}
              placeholder="+44 7123 456789"
            />
            {whatsappError && (
              <p className="text-sm text-red-700">{whatsappError}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="cf-message" className="text-sm font-medium">
              Message *
            </label>
            <textarea
              id="cf-message"
              name="message"
              maxLength={5000}
              required
              rows={4}
              value={form.message}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              className={cn(FIELD, "resize-none")}
              placeholder="Tell us what you're working on…"
            />
            <p className="text-sm text-soft">⌘+Enter to submit</p>
          </div>

          {submitError && <p className="text-sm text-red-700">{submitError}</p>}

          <button
            type="submit"
            disabled={!isValid || submitting}
            className="pill"
          >
            {submitting ? "Sending…" : "Send message"}
          </button>
        </form>

        <div className="overflow-hidden rounded-inner">
          <NightclubQueue compact />
        </div>
      </DialogContent>
    </Dialog>
  );
}
