"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";
import { services } from "@/data/services";
import { courses } from "@/data/courses";
import { whatsappLink } from "@/lib/site";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    interest: "",
    message: "",
  });

  const update = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: "contact-page" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("success");
      setForm({ name: "", phone: "", interest: "", message: "" });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-5 rounded-2xl border border-gold/40 bg-blush/40 p-10 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-charcoal">
          <Icon name="check" className="h-8 w-8" />
        </span>
        <h3 className="font-serif text-2xl text-charcoal">Thank you!</h3>
        <p className="max-w-sm font-sans text-sm text-charcoal-muted">
          Your enquiry has been received. Our team will reach out to you shortly.
          For anything urgent, message us directly on WhatsApp.
        </p>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-sans text-[12px] uppercase tracking-luxe text-white"
        >
          <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp Us
        </a>
        <button
          onClick={() => setStatus("idle")}
          className="font-sans text-[12px] uppercase tracking-luxe text-gold-dark underline-offset-4 hover:underline"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-5 rounded-2xl border border-charcoal/10 bg-white p-7 md:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your Name" required>
          <input
            required
            value={form.name}
            onChange={update("name")}
            placeholder="Full name"
            className={inputCls}
          />
        </Field>
        <Field label="Phone / WhatsApp" required>
          <input
            required
            type="tel"
            value={form.phone}
            onChange={update("phone")}
            placeholder="10-digit mobile number"
            className={inputCls}
          />
        </Field>
      </div>

      <Field label="Service / Course Interest">
        <select
          value={form.interest}
          onChange={update("interest")}
          className={inputCls}
        >
          <option value="">Select an option</option>
          <optgroup label="Parlour Services">
            {services.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
          </optgroup>
          <optgroup label="Academy Courses">
            {courses.map((c) => (
              <option key={c.slug} value={c.name}>
                {c.name}
              </option>
            ))}
          </optgroup>
        </select>
      </Field>

      <Field label="Message" required>
        <textarea
          required
          value={form.message}
          onChange={update("message")}
          rows={4}
          placeholder="Tell us about your requirement, date, or any questions…"
          className={`${inputCls} resize-none`}
        />
      </Field>

      {status === "error" && (
        <p className="rounded-lg bg-red-50 px-4 py-3 font-sans text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-8 py-4 font-sans text-[13px] uppercase tracking-luxe text-cream transition-colors hover:bg-gold hover:text-charcoal disabled:opacity-60"
      >
        {status === "loading" ? "Sending…" : "Send Enquiry"}
        {status !== "loading" && <Icon name="arrowRight" className="h-4 w-4" />}
      </button>
      <p className="text-center font-sans text-xs text-charcoal-muted/70">
        We&apos;ll never share your details. Prefer to talk?{" "}
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gold-dark underline-offset-2 hover:underline"
        >
          Message us on WhatsApp
        </a>
        .
      </p>
    </form>
  );
}

const inputCls =
  "w-full rounded-lg border border-charcoal/15 bg-cream/50 px-4 py-3 font-sans text-sm text-charcoal outline-none transition-colors placeholder:text-charcoal-muted/50 focus:border-gold focus:bg-white";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-sans text-[12px] uppercase tracking-luxe text-charcoal-muted">
        {label} {required && <span className="text-gold-dark">*</span>}
      </span>
      {children}
    </label>
  );
}
