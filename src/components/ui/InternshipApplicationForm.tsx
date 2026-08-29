"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import { COURSES, type Course } from "@/lib/portal";

const FEES: Record<string, Record<string, string>> = {
  "civil-procedure": { "4": "PKR 50,000", "5": "PKR 62,500", "6": "PKR 75,000", "8": "PKR 100,000", "12": "PKR 150,000" },
  "contract-drafting": { "4": "PKR 45,000", "5": "PKR 56,250", "6": "PKR 67,500", "8": "PKR 90,000", "12": "PKR 135,000" },
  "criminal-advocacy": { "4": "PKR 55,000", "5": "PKR 68,750", "6": "PKR 82,500", "8": "PKR 110,000", "12": "PKR 165,000" },
  "legal-research": { "4": "PKR 40,000", "5": "PKR 50,000", "6": "PKR 60,000", "8": "PKR 80,000", "12": "PKR 120,000" },
  "property-title": { "4": "PKR 48,000", "5": "PKR 60,000", "6": "PKR 72,000", "8": "PKR 96,000", "12": "PKR 144,000" },
  "corporate-governance": { "4": "PKR 52,000", "5": "PKR 65,000", "6": "PKR 78,000", "8": "PKR 104,000", "12": "PKR 156,000" },
};

export function InternshipApplicationForm({ course, onBack }: { course: Course; onBack: () => void }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [selectedCourseId, setSelectedCourseId] = useState(course.id);
  const [selectedWeeks, setSelectedWeeks] = useState("4");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    setPending(true);
    const form = event.currentTarget;
    try {
      const response = await fetch("/api/portal/register", { method: "POST", body: new FormData(form) });
      const data = await response.json();
      if (!response.ok) {
        setErrors(data.fields ?? { form: data.error ?? "Please try again." });
        return;
      }
      setSubmittedName(new FormData(form).get("name")?.toString() ?? "Applicant");
      form.reset();
    } catch {
      setErrors({ form: "We could not submit your form. Please try again." });
    } finally {
      setPending(false);
    }
  }

  const fieldClass = (key: string) =>
    `mt-2 w-full rounded-[1rem] border bg-black px-4 py-3 text-[0.95rem] text-ink-strong outline-none transition-colors duration-300 focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)]/40 ${errors[key] ? "border-red-500/60" : "border-line"}`;

  if (submittedName) {
    return <div className="mx-auto max-w-4xl rounded-[1.5rem] border border-[var(--gold)]/40 bg-[var(--bg-elev)] p-8 text-center shadow-[0_24px_70px_rgba(0,0,0,0.25)] sm:p-12"><p className="eyebrow text-[var(--gold)]">Registration received</p><h2 className="mt-4 font-display text-3xl text-ink-strong">Thank you, {submittedName}.</h2><p className="mx-auto mt-4 max-w-xl text-[0.95rem] leading-8 text-muted">Your registration has been successfully submitted. Fee details will be shared after registration.</p><button type="button" onClick={onBack} className="mt-7 rounded-full border border-line px-5 py-3 text-xs uppercase tracking-[0.18em] text-muted hover:border-[var(--gold)]/60 hover:text-[var(--gold)]">Return to courses</button></div>;
  }

  return <form onSubmit={submit} className="mx-auto max-w-4xl rounded-[1.5rem] border border-line bg-[var(--bg-elev)] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.25)] sm:p-10"><button type="button" onClick={onBack} className="text-xs uppercase tracking-[0.18em] text-muted hover:text-[var(--gold)]">← Change course</button><p className="eyebrow mt-8 text-[var(--gold)]">Course registration</p><h2 className="mt-3 font-display text-3xl text-ink-strong">Register your interest</h2><p className="mt-3 max-w-2xl text-[0.9rem] leading-7 text-muted">Choose a course, duration, and fee structure. Fee details are temporary for now.</p><div className="mt-8 grid max-w-3xl gap-5 sm:grid-cols-2"><label className="block text-[0.7rem] uppercase tracking-[0.18em] text-muted">Full name<input name="name" required className={fieldClass("name")} />{errors.name && <span className="mt-1 block normal-case tracking-normal text-red-400">{errors.name}</span>}</label><label className="block text-[0.7rem] uppercase tracking-[0.18em] text-muted">Email address<input name="email" type="email" required className={fieldClass("email")} />{errors.email && <span className="mt-1 block normal-case tracking-normal text-red-400">{errors.email}</span>}</label><label className="block text-[0.7rem] uppercase tracking-[0.18em] text-muted">CNIC<input name="cnic" inputMode="numeric" pattern="[0-9]{5}-[0-9]{7}-[0-9]" placeholder="_____ - _______ - _" required className={fieldClass("cnic")} />{errors.cnic && <span className="mt-1 block normal-case tracking-normal text-red-400">{errors.cnic}</span>}</label><label className="block text-[0.7rem] uppercase tracking-[0.18em] text-muted">Gender<select name="gender" required defaultValue="" className={`${fieldClass("gender")} cursor-pointer hover:border-[var(--gold)]`}><option value="">Select gender</option><option>Female</option><option>Male</option><option>Prefer not to say</option></select>{errors.gender && <span className="mt-1 block normal-case tracking-normal text-red-400">{errors.gender}</span>}</label><label className="block text-[0.7rem] uppercase tracking-[0.18em] text-muted">Choose course<select name="courseId" value={selectedCourseId} onChange={(event) => setSelectedCourseId(event.target.value)} required className={`${fieldClass("courseId")} cursor-pointer hover:border-[var(--gold)]`}><option value="">Select a course</option>{COURSES.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select>{errors.courseId && <span className="mt-1 block normal-case tracking-normal text-red-400">{errors.courseId}</span>}</label><div className="rounded-[1rem] border border-[var(--gold)]/30 bg-black px-4 py-3"><span className="block text-[0.7rem] uppercase tracking-[0.18em] text-muted">Fee structure</span><span className="mt-2 block text-[0.95rem] text-[var(--gold)]">{selectedWeeks ? FEES[selectedCourseId]?.[selectedWeeks] ?? "Details after registration" : "Select duration"}</span></div><label className="block text-[0.7rem] uppercase tracking-[0.18em] text-muted">Study duration<select name="durationWeeks" value={selectedWeeks} onChange={(event) => setSelectedWeeks(event.target.value)} required className={`${fieldClass("durationWeeks")} cursor-pointer hover:border-[var(--gold)]`}><option value="">Select weeks</option><option value="4">4 weeks</option><option value="5">5 weeks</option><option value="6">6 weeks</option><option value="8">8 weeks</option><option value="12">12 weeks</option></select></label><label className="block text-[0.7rem] uppercase tracking-[0.18em] text-muted">Location<input name="location" required placeholder="City, country" className={fieldClass("location")} />{errors.location && <span className="mt-1 block normal-case tracking-normal text-red-400">{errors.location}</span>}</label></div>{errors.form && <p className="mt-5 text-sm text-red-400">{errors.form}</p>}<button type="submit" disabled={pending} className="mt-7 inline-flex min-h-11 rounded-full bg-[var(--gold)] px-8 py-3 text-xs font-medium uppercase tracking-[0.22em] text-black shadow-[0_10px_30px_rgba(0,0,0,0.2)] transition-transform duration-300 hover:scale-[1.02] disabled:opacity-60">{pending ? "Submitting…" : "Submit registration"}</button></form>;
}
