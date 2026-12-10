import { budgets, projectTypes } from "./site";

/** Shared, dependency-free validation used by the form and the API route. */

export type ContactInput = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  description: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const limits = {
  name: 100,
  email: 254,
  company: 120,
  description: 4000,
} as const;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/;

/** Trim, drop control characters (keeping newlines in long text) and cap length. */
export function clean(value: unknown, max: number, multiline = false): string {
  if (typeof value !== "string") return "";
  const stripped = multiline
    ? value.replace(/[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g, "")
    : value.replace(/[\u0000-\u001F\u007F]/g, " ");
  return stripped.trim().slice(0, max);
}

export function normalize(raw: Partial<Record<keyof ContactInput, unknown>>): ContactInput {
  return {
    name: clean(raw.name, limits.name),
    email: clean(raw.email, limits.email).toLowerCase(),
    company: clean(raw.company, limits.company),
    projectType: clean(raw.projectType, 60),
    budget: clean(raw.budget, 60),
    description: clean(raw.description, limits.description, true),
  };
}

export function validate(v: ContactInput): ContactErrors {
  const e: ContactErrors = {};
  if (v.name.length < 2) e.name = "Please enter your full name.";
  if (!EMAIL_RE.test(v.email)) e.email = "Please enter a valid business email.";
  if (!(projectTypes as readonly string[]).includes(v.projectType)) e.projectType = "Please choose a project type.";
  if (v.budget && !(budgets as readonly string[]).includes(v.budget)) e.budget = "Please choose a budget range.";
  if (v.description.length < 20)
    e.description = "Please share a little more about your project (at least 20 characters).";
  return e;
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
