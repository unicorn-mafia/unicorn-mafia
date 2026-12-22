"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import posthog from "posthog-js";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import PixelArt, { ICONS } from "@/app/_components/pixel/pixel-art";
import { cn } from "@/lib/utils";

const INITIAL_FORM = {
  name: "",
  email: "",
  company: "",
  whatsapp: "",
  message: "",
};

type FormData = typeof INITIAL_FORM;
type Field = keyof FormData;
type Errors = Partial<Record<Field, string>>;

function validate(form: FormData): Errors {
  const errors: Errors = {};
  if (!form.name.trim()) errors.name = "Enter your name";
  if (!/^\S+@\S+$/.test(form.email.trim()))
    errors.email = "Enter an email address, like ada@example.com";
  if (form.whatsapp.trim()) {
    if (!form.whatsapp.trim().startsWith("+"))
      errors.whatsapp = "Start with + and the country code";
    else if (!/^\+\d{8,15}$/.test(form.whatsapp.replace(/\s/g, "")))
      errors.whatsapp = "Enter 8 to 15 digits after the +";
  }
  if (!form.message.trim()) errors.message = "Write a message";
  return errors;
}

/** Matches the limits in app/api/contact/route.ts. */
const FIELDS: {
  name: Field;
  label: string;
  max: number;
  type?: string;
  autoComplete?: string;
  optional?: boolean;
  placeholder?: string;
}[] = [
  { name: "name", label: "Name", max: 200, autoComplete: "name" },
  {
    name: "email",
    label: "Email",
    max: 320,
    type: "email",
    autoComplete: "email",
  },
  {
    name: "company",
    label: "Company",
    max: 200,
    autoComplete: "organization",
    optional: true,
  },
  {
    name: "whatsapp",
    label: "WhatsApp",
    max: 40,
    type: "tel",
    autoComplete: "tel",
    optional: true,
    placeholder: "+44",
  },
  { name: "message", label: "Message", max: 5000 },
];

const INPUT =
  "w-full rounded-control bg-fog px-4 text-base text-black outline-none placeholder:text-soft hover:bg-fog-deep focus:bg-white focus:inset-ring-2 focus:inset-ring-black aria-invalid:inset-ring-2 aria-invalid:inset-ring-horn-red";

export default function ContactForm({
  children,
  title = "Get in touch",
}: {
  /** The button that opens the form. */
  children: ReactNode;
  title?: string;
}) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"editing" | "sending" | "sent">(
    "editing",
  );
  const [submitError, setSubmitError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const change = (name: Field, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setSubmitError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    const found = validate(form);
    setErrors(found);
    const first = FIELDS.find((f) => found[f.name]);
    if (first) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${first.name}"]`)
        ?.focus();
      return;
    }

    setStatus("sending");
    setSubmitError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, email: form.email.trim() }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong");
      }
      posthog.capture("contact_form_submitted", {
        has_company: !!form.company,
        has_whatsapp: !!form.whatsapp,
      });
      setStatus("sent");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to send message";
      posthog.capture("contact_form_error", { error_message: message });
      posthog.captureException(err);
      setSubmitError(message);
      setStatus("editing");
    }
  };

  const handleOpenChange = (next: boolean) => {
    if (next) {
      posthog.capture("contact_form_opened");
      // Start again after a sent message, but keep an unfinished one
      if (status === "sent") {
        setForm(INITIAL_FORM);
        setStatus("editing");
      }
    }
    setOpen(next);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogPortal>
        <DialogOverlay className="bg-black/60" />
        <DialogPrimitive.Content className="cut fixed top-1/2 left-1/2 z-50 grid max-h-[calc(100dvh-24px)] w-[calc(100%-24px)] max-w-[1080px] -translate-1/2 overflow-y-auto bg-white text-black outline-none [--r:28px] [--step:8px] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 tab:min-h-[640px] tab:grid-cols-[5fr_7fr] tab:[--r:40px] tab:[--step:12px]">
          {/* Same print treatment as the hackathon cards */}
          <div className="relative hidden bg-horn-blue tab:block">
            <Image
              src="/hackathons-events/events/london-mozart.jpg"
              alt=""
              fill
              sizes="450px"
              className="object-cover object-[42%_50%] mix-blend-multiply contrast-135 grayscale"
            />
          </div>

          <div className="flex flex-col p-6 pb-10 tab:p-12">
            <DialogTitle className="bit pr-14 text-[36px]/9 font-bold tracking-[-0.02em] tab:text-[48px]/[46px]">
              {status === "sent" ? "Message sent" : title}
            </DialogTitle>
            <DialogDescription
              role="status"
              className="mt-3 text-[17px]/[26px] text-soft"
            >
              {status === "sent"
                ? `We'll reply to ${form.email.trim()}.`
                : "Tell us what you have in mind."}
            </DialogDescription>

            {status === "sent" ? (
              <div className="mt-10 flex flex-1 flex-col items-start justify-between gap-16">
                <PixelArt cells={ICONS.check} beads className="size-24" />
                <DialogClose asChild>
                  <button type="button" autoFocus className="pill">
                    Done
                  </button>
                </DialogClose>
              </div>
            ) : (
              <form
                ref={formRef}
                noValidate
                onSubmit={handleSubmit}
                className="mt-8 grid flex-1 content-start gap-x-4 gap-y-5 tab:mt-10 tab:grid-cols-2"
              >
                {FIELDS.map((f) => {
                  const error = errors[f.name];
                  const shared = {
                    id: `cf-${f.name}`,
                    name: f.name,
                    maxLength: f.max,
                    value: form[f.name],
                    "aria-required": !f.optional,
                    "aria-invalid": error ? true : undefined,
                    "aria-describedby": error
                      ? `cf-${f.name}-error`
                      : undefined,
                  };
                  return (
                    <div
                      key={f.name}
                      className={cn(
                        "grid content-start gap-2",
                        f.name === "message" && "tab:col-span-2",
                      )}
                    >
                      <span className="flex justify-between text-[15px]/5">
                        <label htmlFor={shared.id} className="font-semibold">
                          {f.label}
                        </label>
                        {f.optional && (
                          <span className="text-soft">Optional</span>
                        )}
                      </span>
                      {f.name === "message" ? (
                        <textarea
                          {...shared}
                          rows={5}
                          onChange={(e) => change(f.name, e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && (e.metaKey || e.ctrlKey))
                              formRef.current?.requestSubmit();
                          }}
                          className={cn(INPUT, "resize-none py-3.5")}
                        />
                      ) : (
                        <input
                          {...shared}
                          type={f.type ?? "text"}
                          autoComplete={f.autoComplete}
                          placeholder={f.placeholder}
                          onChange={(e) => change(f.name, e.target.value)}
                          className={cn(INPUT, "h-13")}
                        />
                      )}
                      {error && (
                        <p
                          id={`cf-${f.name}-error`}
                          className="text-[15px]/5 text-red-700"
                        >
                          {error}
                        </p>
                      )}
                    </div>
                  );
                })}

                <div className="mt-2 flex flex-col gap-4 tab:col-span-2 tab:flex-row tab:items-center tab:gap-6">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="pill"
                  >
                    {status === "sending" ? "Sending…" : "Send message"}
                  </button>
                  {submitError && (
                    <p role="alert" className="text-[15px]/5 text-red-700">
                      {submitError}
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>

          <DialogClose
            aria-label="Close"
            className="absolute top-5 right-5 flex size-11 cursor-pointer items-center justify-center rounded-full bg-fog hover:bg-fog-deep tab:top-10 tab:right-10"
          >
            <PixelArt cells={ICONS.close} className="size-3.5" />
          </DialogClose>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}
