"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";

type FormValues = {
  name: string;
  company: string;
  email: string;
  phone: string;
  role: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

export default function ContactForm({
  formDict,
}: {
  formDict: Dictionary["contact"]["form"];
}) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    company: "",
    email: "",
    phone: "",
    role: formDict.roles[0]?.value ?? "investor",
    message: "",
  });

  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (v: FormValues): FormErrors => {
    const errs: FormErrors = {};
    if (!v.name.trim()) errs.name = formDict.errors.name;
    if (!v.company.trim()) errs.company = formDict.errors.company;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
      errs.email = formDict.errors.email;
    }
    if (!v.phone.trim() || v.phone.trim().length < 6) {
      errs.phone = formDict.errors.phone;
    }
    if (v.message.trim().length < 10) {
      errs.message = formDict.errors.message;
    }
    return errs;
  };

  const errors = validate(values);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({
      name: true,
      company: true,
      email: true,
      phone: true,
      role: true,
      message: true,
    });

    if (Object.keys(errors).length > 0) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setValues({
      name: "",
      company: "",
      email: "",
      phone: "",
      role: formDict.roles[0]?.value ?? "investor",
      message: "",
    });
    setTouched({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-xl border border-[#1DB954]/40 bg-[#F6F8F7] p-8 sm:p-10 text-center"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1DB954]/15 text-[#1DB954]">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h3 className="mt-5 text-2xl font-bold text-[#0A2220]">
          {formDict.success.title}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#3A4A3F]">
          {formDict.success.body}
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="mt-7 inline-flex items-center justify-center rounded-md bg-[#0A2220] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1DB954] hover:text-[#0A2220]"
        >
          {formDict.success.reset}
        </button>
      </div>
    );
  }

  const inputClass = (hasError: boolean) =>
    `mt-1.5 block w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0A2220] placeholder:text-[#3A4A3F]/50 focus:outline-none focus:ring-2 ${
      hasError
        ? "border-red-600 focus:border-red-600 focus:ring-red-600/20"
        : "border-[#E2E8E4] focus:border-[#1DB954] focus:ring-[#1DB954]/20"
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#E2E8E4] bg-white p-6 shadow-xs sm:p-8 space-y-5"
    >
      <div>
        <h2 className="text-xl font-bold text-[#0A2220]">{formDict.heading}</h2>
        <p className="mt-1 text-sm text-[#3A4A3F]">{formDict.subheading}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[#0A2220]">
            {formDict.name}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            placeholder={formDict.namePlaceholder}
            aria-invalid={Boolean(touched.name && errors.name)}
            className={inputClass(Boolean(touched.name && errors.name))}
          />
          {touched.name && errors.name && (
            <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-company" className="block text-xs font-semibold uppercase tracking-wider text-[#0A2220]">
            {formDict.company}
          </label>
          <input
            id="contact-company"
            name="organization"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => handleChange("company", e.target.value)}
            onBlur={() => handleBlur("company")}
            placeholder={formDict.companyPlaceholder}
            aria-invalid={Boolean(touched.company && errors.company)}
            className={inputClass(Boolean(touched.company && errors.company))}
          />
          {touched.company && errors.company && (
            <p className="mt-1.5 text-xs text-red-700">{errors.company}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[#0A2220]">
            {formDict.email}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            dir="ltr"
            autoComplete="email"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            placeholder={formDict.emailPlaceholder}
            aria-invalid={Boolean(touched.email && errors.email)}
            className={inputClass(Boolean(touched.email && errors.email))}
          />
          {touched.email && errors.email && (
            <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#0A2220]">
            {formDict.phone}
          </label>
          <input
            id="contact-phone"
            name="tel"
            type="tel"
            dir="ltr"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            onBlur={() => handleBlur("phone")}
            placeholder={formDict.phonePlaceholder}
            aria-invalid={Boolean(touched.phone && errors.phone)}
            className={inputClass(Boolean(touched.phone && errors.phone))}
          />
          {touched.phone && errors.phone && (
            <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-role" className="block text-xs font-semibold uppercase tracking-wider text-[#0A2220]">
          {formDict.role}
        </label>
        <select
          id="contact-role"
          name="role"
          value={values.role}
          onChange={(e) => handleChange("role", e.target.value)}
          className={inputClass(false)}
        >
          {formDict.roles.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-[#0A2220]">
          {formDict.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          onBlur={() => handleBlur("message")}
          placeholder={formDict.messagePlaceholder}
          aria-invalid={Boolean(touched.message && errors.message)}
          className={inputClass(Boolean(touched.message && errors.message))}
        />
        {touched.message && errors.message && (
          <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1DB954] px-6 py-3.5 text-sm font-semibold text-[#0A2220] transition-colors hover:bg-[#22C55E] sm:w-auto"
      >
        <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
        <span>{formDict.submit}</span>
      </button>
    </form>
  );
}
