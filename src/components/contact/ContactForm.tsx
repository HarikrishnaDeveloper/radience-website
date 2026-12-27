"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");

  useEffect(() => {
    const product = searchParams.get("product");
    const subject = searchParams.get("subject");

    if (product) {
      setForm((prev) =>
        prev.subject ? prev : { ...prev, subject: `Product Enquiry: ${product}` }
      );
    } else if (subject) {
      setForm((prev) => (prev.subject ? prev : { ...prev, subject }));
    }
  }, [searchParams]);

  function validateClient(data: FormState): Record<string, string> {
    const errors: Record<string, string> = {};
    if (data.name.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (data.phone.trim().length > 0 && !/^[+\d\s().-]{7,25}$/.test(data.phone.trim())) {
      errors.phone = "Please enter a valid phone number or leave it blank.";
    }
    if (data.subject.trim().length < 3) {
      errors.subject = "Please enter a subject.";
    }
    if (data.message.trim().length < 10) {
      errors.message = "Please enter a message of at least 10 characters.";
    }
    return errors;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");

    const clientErrors = validateClient(form);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus("error");
      setFeedback("Please review the highlighted fields before submitting.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFieldErrors(data.fieldErrors ?? {});
        setFeedback(
          data.error || "We could not submit your enquiry. Please check your details."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Thank you for contacting Radience. Your enquiry has been recorded."
      );
      setForm(INITIAL_STATE);
    } catch {
      setStatus("error");
      setFeedback("Network error while sending your enquiry. Please try again.");
    }
  }

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <h2 className="text-xl font-bold text-navy-900 sm:text-2xl">Send an Enquiry</h2>
      <p className="mt-1.5 text-sm text-slate-600">
        Share your enquiry regarding Radience products, partnerships, or business software.
      </p>

      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-navy-900">
            Name <span className="text-electric-600">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-electric-500 focus:ring-2 focus:ring-electric-100"
            placeholder="Your full name"
          />
          {fieldErrors.name ? (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.name}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-navy-900">
            Email <span className="text-electric-600">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-electric-500 focus:ring-2 focus:ring-electric-100"
            placeholder="you@company.com"
          />
          {fieldErrors.email ? (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.email}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-sm font-semibold text-navy-900">
            Phone
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-electric-500 focus:ring-2 focus:ring-electric-100"
            placeholder="Optional contact number"
          />
          {fieldErrors.phone ? (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.phone}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-company" className="block text-sm font-semibold text-navy-900">
            Company
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={(e) => updateField("company", e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-electric-500 focus:ring-2 focus:ring-electric-100"
            placeholder="Organization or brand name"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-subject" className="block text-sm font-semibold text-navy-900">
            Subject <span className="text-electric-600">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            value={form.subject}
            onChange={(e) => updateField("subject", e.target.value)}
            aria-invalid={Boolean(fieldErrors.subject)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-electric-500 focus:ring-2 focus:ring-electric-100"
            placeholder="Product enquiry, partnership, or business software"
          />
          {fieldErrors.subject ? (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.subject}</p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="block text-sm font-semibold text-navy-900">
            Message <span className="text-electric-600">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            aria-invalid={Boolean(fieldErrors.message)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-electric-500 focus:ring-2 focus:ring-electric-100"
            placeholder="Tell us about your requirements, product interest, or collaboration idea."
          />
          {fieldErrors.message ? (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.message}</p>
          ) : null}
        </div>
      </div>

      {/* Live status feedback */}
      <div aria-live="polite" className="mt-5">
        {status === "success" ? (
          <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
        ) : null}
        {status === "error" && feedback ? (
          <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
        ) : null}
      </div>

      <div className="mt-6">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-electric-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {status === "submitting" ? "Sending Enquiry..." : "Submit Enquiry"}
        </button>
      </div>
    </form>
  );
}
