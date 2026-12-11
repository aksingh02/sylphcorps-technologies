"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2, Mail } from "lucide-react";
import { budgets, projectTypes, site } from "@/lib/site";
import { limits, normalize, validate, type ContactErrors, type ContactInput } from "@/lib/contact";
import { Eyebrow, Reveal, RevealText } from "@/components/motion/Reveal";
import { ZoomCard3D } from "@/components/motion/ScrollFx";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string; offerEmail?: boolean };

const empty: ContactInput = { name: "", email: "", company: "", projectType: "", budget: "", description: "" };

function Field({
  id,
  label,
  error,
  optional,
  children,
  className = "",
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm text-fg/90">
        {label}
        {optional && <span className="text-xs text-dim">Optional</span>}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            className="mt-2 text-xs text-red-700 dark:text-red-300"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const startedAt = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const set = (k: keyof ContactInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (touched[k]) setErrors(validate(normalize(next)));
  };
  const blur = (k: keyof ContactInput) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(normalize(values)));
  };
  const err = (k: keyof ContactInput) => (touched[k] ? errors[k] : undefined);
  const a11y = (k: keyof ContactInput) => ({
    "aria-invalid": err(k) ? true : undefined,
    "aria-describedby": err(k) ? `${k}-error` : undefined,
  });

  const mailtoHref = () => {
    const v = normalize(values);
    const body = `Name: ${v.name}\nCompany: ${v.company}\nProject type: ${v.projectType}\nBudget: ${v.budget}\n\n${v.description}`;
    return `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry: ${v.projectType || "New project"}`)}&body=${encodeURIComponent(body)}`;
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = normalize(values);
    const found = validate(v);
    setErrors(found);
    setTouched({ name: true, email: true, company: true, projectType: true, budget: true, description: true });
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    const honeypot = (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch(site.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, website: honeypot, startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: ContactErrors };
      if (res.ok && data.ok) {
        setStatus({ kind: "sent" });
        setValues(empty);
        setTouched({});
        return;
      }
      if (data.error === "invalid" && data.fields) {
        setErrors(data.fields);
        setStatus({ kind: "idle" });
        return;
      }
      const messages: Record<string, string> = {
        not_configured:
          "Our online form isn't connected to our inbox yet, so your message was not sent. Please email us directly — it only takes a moment.",
        rate_limited: "You've sent several messages in a short time. Please wait a few minutes, or email us directly.",
        delivery_failed: "We couldn't deliver your message just now. Please try again shortly, or email us directly.",
        rejected: "Your message couldn't be accepted. Please wait a few seconds and try again, or email us directly.",
      };
      setStatus({
        kind: "error",
        message: messages[data.error ?? ""] ?? "Something went wrong. Please try again, or email us directly.",
        offerEmail: true,
      });
    } catch {
      setStatus({
        kind: "error",
        message: "We couldn't reach our server. Check your connection and try again, or email us directly.",
        offerEmail: true,
      });
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-20 md:py-28 lg:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow className="mb-6">Contact</Eyebrow>
            <RevealText
              as="h2"
              id="contact-title"
              text="Tell us what you're building."
              className="font-display text-[clamp(2.2rem,4.4vw,4rem)] font-medium leading-[1.02] tracking-[-0.02em]"
            />
            <Reveal delay={0.1}>
              <RevealText
                as="p"
                mode="fade"
                delay={0.15}
                className="mt-8 max-w-md leading-relaxed text-muted"
                text="Share a few details about your project and we'll get back to you to explore what's possible. Prefer email? Write to us directly."
              />
              <a
                href={`mailto:${site.email}`}
                className="group mt-8 inline-flex items-center gap-3 soft-card rounded-2xl bg-ink-2/60 px-5 py-4"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent/30 to-violet/30">
                  <Mail aria-hidden className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-xs text-dim">Email</span>
                  <span className="text-fg">{site.email}</span>
                </span>
              </a>
            </Reveal>
          </div>
        </div>

        <ZoomCard3D className="lg:col-span-7" intensity={0.5}>
          <div className="border-glow rounded-[1.75rem]">
            <div className="relative z-[1] rounded-[1.75rem] bg-ink-2/80 p-6 backdrop-blur md:p-10">
              <AnimatePresence mode="wait">
                {status.kind === "sent" ? (
                  <motion.div
                    key="sent"
                    role="status"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[28rem] flex-col items-center justify-center text-center"
                  >
                    <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-cyan to-accent text-ink">
                      <Check aria-hidden className="h-7 w-7" />
                    </span>
                    <h3 className="font-display text-3xl font-medium tracking-tight">Message received.</h3>
                    <p className="mt-3 max-w-sm text-muted">
                      Thank you for reaching out. We&apos;ll review your project details and reply to your email soon.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        startedAt.current = Date.now();
                        setStatus({ kind: "idle" });
                      }}
                      className="mt-8 text-sm text-fg underline underline-offset-4"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    ref={formRef}
                    onSubmit={onSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid gap-5 md:grid-cols-2"
                    aria-describedby="form-note"
                  >
                    <Field id="name" label="Full Name" error={err("name")}>
                      <input
                        id="name"
                        name="name"
                        className="field"
                        autoComplete="name"
                        maxLength={limits.name}
                        value={values.name}
                        onChange={set("name")}
                        onBlur={blur("name")}
                        required
                        {...a11y("name")}
                      />
                    </Field>
                    <Field id="email" label="Business Email" error={err("email")}>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        inputMode="email"
                        className="field"
                        autoComplete="email"
                        maxLength={limits.email}
                        value={values.email}
                        onChange={set("email")}
                        onBlur={blur("email")}
                        required
                        {...a11y("email")}
                      />
                    </Field>
                    <Field id="company" label="Company Name" optional error={err("company")}>
                      <input
                        id="company"
                        name="company"
                        className="field"
                        autoComplete="organization"
                        maxLength={limits.company}
                        value={values.company}
                        onChange={set("company")}
                        onBlur={blur("company")}
                        {...a11y("company")}
                      />
                    </Field>
                    <Field id="projectType" label="Project Type" error={err("projectType")}>
                      <select
                        id="projectType"
                        name="projectType"
                        className="field"
                        value={values.projectType}
                        onChange={set("projectType")}
                        onBlur={blur("projectType")}
                        required
                        {...a11y("projectType")}
                      >
                        <option value="" disabled>
                          Select a project type
                        </option>
                        {projectTypes.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <fieldset className="md:col-span-2">
                      <legend className="mb-2 flex w-full items-baseline justify-between text-sm text-fg/90">
                        Estimated Budget
                        <span className="text-xs text-dim">Optional</span>
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {budgets.map((b) => {
                          const checked = values.budget === b;
                          return (
                            <label
                              key={b}
                              className={`cursor-pointer soft-chip rounded-full px-4 py-2 text-sm transition-all duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${
                                checked
                                  ? "!bg-fg !bg-none text-ink"
                                  : "text-muted hover:text-fg"
                              }`}
                            >
                              <input
                                type="radio"
                                name="budget"
                                value={b}
                                checked={checked}
                                onChange={set("budget")}
                                className="sr-only"
                              />
                              {b}
                            </label>
                          );
                        })}
                      </div>
                      {err("budget") && (
                        <p role="alert" className="mt-2 text-xs text-red-700 dark:text-red-300">
                          {err("budget")}
                        </p>
                      )}
                    </fieldset>
                    <Field id="description" label="Project Description" error={err("description")} className="md:col-span-2">
                      <textarea
                        id="description"
                        name="description"
                        rows={6}
                        className="field resize-y"
                        maxLength={limits.description}
                        placeholder="What are you building, who is it for, and what does success look like?"
                        value={values.description}
                        onChange={set("description")}
                        onBlur={blur("description")}
                        required
                        {...a11y("description")}
                      />
                      <p className="mt-1.5 text-right text-xs tabular-nums text-dim">
                        {values.description.length}/{limits.description}
                      </p>
                    </Field>

                    {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
                    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                      <label htmlFor="website">Website</label>
                      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                    </div>

                    <AnimatePresence>
                      {status.kind === "error" && (
                        <motion.div
                          role="alert"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden md:col-span-2"
                        >
                          <div className="soft-card rounded-xl bg-ink-2 p-4 text-sm text-fg">
                            <p>{status.message}</p>
                            {status.offerEmail && (
                              <a href={mailtoHref()} className="mt-2 inline-flex items-center gap-1.5 font-medium text-fg underline underline-offset-4">
                                Email {site.email} with your details
                              </a>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex flex-col-reverse items-start gap-4 pt-2 md:col-span-2 md:flex-row md:items-center md:justify-between">
                      <p id="form-note" className="max-w-xs text-xs leading-relaxed text-dim">
                        We use your details only to respond to your enquiry. See our{" "}
                        <a href="/privacy/" className="underline underline-offset-2 hover:text-fg">
                          privacy policy
                        </a>
                        .
                      </p>
                        <button
                          type="submit"
                          disabled={status.kind === "sending"}
                          className="group inline-flex h-12 items-center gap-2 btn-soft rounded-full bg-fg px-7 text-sm font-medium text-ink disabled:opacity-70"
                        >
                          {status.kind === "sending" ? (
                            <>
                              <Loader2 aria-hidden className="h-4 w-4 animate-spin" /> Sending…
                            </>
                          ) : (
                            <>
                              Send Project Details
                            </>
                          )}
                        </button>
                    </div>
                    <p aria-live="polite" className="sr-only">
                      {status.kind === "sending" ? "Sending your message" : ""}
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </ZoomCard3D>
      </div>
    </section>
  );
}
