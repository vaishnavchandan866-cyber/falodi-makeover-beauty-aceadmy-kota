"use client";

import { useState } from "react";
import type { Course } from "@/data/courses";
import { Icon } from "@/components/icons";
import { whatsappLink } from "@/lib/site";

/** Compact featured course card for the Home academy preview. */
export function CoursePreviewCard({ course }: { course: Course }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_40px_-24px_rgba(26,26,26,0.4)] transition-all duration-500 ease-luxe hover:-translate-y-1 hover:shadow-[0_28px_60px_-24px_rgba(26,26,26,0.4)]">
      <div className="relative aspect-[3/2] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={course.image}
          alt={course.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 font-sans text-[11px] uppercase tracking-luxe text-charcoal">
          {course.level}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-serif text-xl text-charcoal">{course.name}</h3>
        <p className="mt-2 flex-1 font-sans text-sm leading-relaxed text-charcoal-muted">
          {course.short}
        </p>
        <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-sans text-[13px] text-charcoal-muted">
          <div className="flex items-center gap-2">
            <Icon name="clock" className="h-4 w-4 text-gold-dark" />
            {course.duration}
          </div>
          <div className="flex items-center gap-2">
            <Icon name="award" className="h-4 w-4 text-gold-dark" />
            {course.feeRange}
          </div>
        </dl>
      </div>
    </article>
  );
}

/** Full course card with certification badge, next-batch, syllabus accordion. */
export function CourseFullCard({ course }: { course: Course }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white transition-all duration-500 hover:border-gold/60 hover:shadow-[0_24px_60px_-28px_rgba(26,26,26,0.4)]">
      <div className="grid gap-0 md:grid-cols-[1fr_1.3fr]">
        <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={course.image}
            alt={course.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 font-sans text-[11px] uppercase tracking-luxe text-charcoal">
            {course.level}
          </span>
        </div>

        <div className="flex flex-col p-7 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-serif text-2xl text-charcoal">{course.name}</h3>
            <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-gold/50 bg-blush/40 px-3 py-1 font-sans text-[10px] uppercase tracking-luxe text-gold-dark">
              <Icon name="award" className="h-3.5 w-3.5" /> Certified
            </span>
          </div>
          <p className="mt-3 font-sans text-sm leading-relaxed text-charcoal-muted">
            {course.description}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4 border-y border-charcoal/10 py-5 font-sans text-sm">
            <Meta icon="clock" label="Duration" value={course.duration} />
            <Meta icon="gem" label="Fee Range" value={course.feeRange} />
            <Meta icon="calendar" label="Next Batch" value={course.nextBatch} />
            <Meta icon="award" label="Award" value={course.certification} />
          </div>

          {/* Syllabus accordion */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="mt-6 flex items-center justify-between font-sans text-[13px] uppercase tracking-luxe text-charcoal transition-colors hover:text-gold-dark"
          >
            View Syllabus
            <Icon
              name="plus"
              className={`h-5 w-5 text-gold-dark transition-transform duration-300 ${
                open ? "rotate-45" : ""
              }`}
            />
          </button>
          <div
            className={`grid transition-all duration-500 ease-luxe ${
              open ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="space-y-5 rounded-xl bg-cream p-5">
                {course.syllabus.map((mod) => (
                  <div key={mod.title}>
                    <h4 className="font-serif text-base text-charcoal">
                      {mod.title}
                    </h4>
                    <ul className="mt-2 space-y-1.5">
                      {mod.points.map((p) => (
                        <li
                          key={p}
                          className="flex items-start gap-2 font-sans text-sm text-charcoal-muted"
                        >
                          <Icon
                            name="check"
                            className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                          />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <a
            href={whatsappLink(
              `Hi Falodi Makeover, I'd like to enroll in the ${course.name} (next batch ${course.nextBatch}).`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-7 py-3.5 font-sans text-[12px] uppercase tracking-luxe text-cream transition-colors hover:bg-gold hover:text-charcoal"
          >
            Enroll Now <Icon name="arrowRight" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}

function Meta({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon name={icon} className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
      <div>
        <dt className="text-[11px] uppercase tracking-luxe text-charcoal-muted/70">
          {label}
        </dt>
        <dd className="mt-0.5 text-charcoal">{value}</dd>
      </div>
    </div>
  );
}
