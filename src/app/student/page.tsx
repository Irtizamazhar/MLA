import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { StudentPortal } from "@/components/ui/StudentPortal";
import { StudentPortalHeroVisual } from "@/components/ui/StudentPortalHeroVisual";

export const metadata = {
  title: "Student Portal — MLA Advocates",
  description:
    "Course programme and chambers material for students and interns at MLA Advocates.",
};

export default function StudentPage() {
  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <SiteHeader />

      <main id="main" className="relative overflow-hidden pb-16 pt-20 sm:pb-20 sm:pt-24 lg:pt-24">
        <section className="shell !mx-auto w-full max-w-[76rem]">
          <div className="student-portal-hero-grid items-start">
            <div className="max-w-[46rem]">
              <div className="mb-6 sm:mb-8">
                <div className="inline-block">
                  <span className="eyebrow text-[var(--gold)]">The Pupillage</span>
                  <div className="mt-3 h-px w-10 bg-[var(--gold)]/50" />
                </div>
              </div>
              <h1 className="display-lg mt-0 text-ink-strong leading-[0.86]">
                Training that starts where the textbook stops.
              </h1>
              <p className="mt-4 text-[0.9375rem] leading-7 text-muted sm:mt-5 sm:text-base sm:leading-8 md:text-lg">
                The chambers programme covers procedure, drafting, and advocacy as they are
                actually practised. Interns carry additional obligations alongside the course
                work.
              </p>
            </div>
            <StudentPortalHeroVisual />
          </div>
        </section>

        <section className="shell !mx-auto mt-14 w-full max-w-[76rem] sm:mt-16">
          <StudentPortal />
        </section>
      </main>

      <SiteFooter />
    </>
  );
}




