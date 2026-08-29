"use client";

import { useState } from "react";

import { CourseGrid } from "@/components/ui/CourseGrid";
import { InterneeApplicationForm } from "@/components/ui/InterneeApplicationForm";
import { InternshipApplicationForm } from "@/components/ui/InternshipApplicationForm";
import type { Course } from "@/lib/portal";

type Section = "landing" | "internee" | "student";

export function StudentPortal() {
  const [section, setSection] = useState<Section>("landing");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  function chooseCourse(course: Course) {
    setSelectedCourse(course);
    setSection("student");
  }

  return (
    <div>
      <div className="relative grid gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-7">
        <button type="button" onClick={() => setSection("internee")} className={`group rounded-[1.5rem] border p-7 text-left shadow-[0_18px_50px_rgba(0,0,0,0.18)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,0,0,0.28)] sm:p-9 ${section === "internee" ? "border-[var(--gold)]/70 bg-[var(--bg-elev)]" : "border-line bg-[var(--bg-elev)]/40 hover:border-[var(--gold)]/40"}`}>
          <span className="eyebrow text-[var(--gold)]">Portal</span><h2 className="mt-3 font-display text-3xl text-ink-strong">Internee</h2><p className="mt-2 text-[0.9rem] leading-7 text-muted">Apply for an internship and gain practical legal experience.</p>
        </button>
        <div className="hidden items-center md:flex" aria-hidden><span className="h-24 w-px bg-gradient-to-b from-transparent via-[var(--gold)]/60 to-transparent" /><span className="-ml-1 rounded-full border border-[var(--gold)]/40 bg-[var(--bg-deep)] px-2 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-[var(--gold)]">or</span></div>
        <button type="button" onClick={() => setSection("student")} className={`group rounded-[1.5rem] border p-7 text-left shadow-[0_18px_50px_rgba(0,0,0,0.18)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,0,0,0.28)] sm:p-9 ${section === "student" ? "border-[var(--gold)]/70 bg-[var(--bg-elev)]" : "border-line bg-[var(--bg-elev)]/40 hover:border-[var(--gold)]/40"}`}>
          <span className="eyebrow text-[var(--gold)]">Portal</span><h2 className="mt-3 font-display text-3xl text-ink-strong">Student</h2><p className="mt-2 text-[0.9rem] leading-7 text-muted">Explore courses and register for practical legal training.</p>
        </button>
      </div>

      <div className="mt-12">
        {section === "internee" ? (
          <InterneeApplicationForm onBack={() => setSection("landing")} />
        ) : selectedCourse ? (
          <InternshipApplicationForm course={selectedCourse} onBack={() => setSelectedCourse(null)} />
        ) : section === "student" ? (
          <>
            <h2 className="font-display text-2xl text-ink-strong sm:text-[1.75rem]">Course Programme</h2>
            <div className="mt-3 h-px w-8 bg-[var(--gold)]/50" />
            <button type="button" onClick={() => setSection("landing")} className="mt-5 text-xs uppercase tracking-[0.18em] text-muted hover:text-[var(--gold)]">← Back to portal choices</button>
            <div className="mt-8"><CourseGrid onSelect={chooseCourse} /></div>
          </>
        ) : (
          <div className="relative overflow-hidden rounded-[1.5rem] border border-line bg-[var(--bg-elev)] p-7 shadow-[0_24px_70px_rgba(0,0,0,0.25)] sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[var(--gold)]/5 blur-3xl" aria-hidden />
            <p className="eyebrow text-[var(--gold)]">Student portal</p>
            <h2 className="mt-4 font-display text-3xl text-ink-strong">Explore practical legal training.</h2>
            <p className="mt-4 max-w-2xl text-[0.95rem] leading-8 text-muted">View the available courses, compare the temporary fee information, and register for the programme that suits you.</p>
            <button type="button" onClick={() => setSection("student")} className="mt-7 inline-flex min-h-11 items-center rounded-full bg-[var(--gold)] px-6 py-3 text-xs font-medium uppercase tracking-[0.22em] text-black transition-transform duration-300 hover:scale-[1.02]">View courses</button>
          </div>
        )}
      </div>
    </div>
  );
}
