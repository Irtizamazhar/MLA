# Public Student Portal Internship Flow

## Goal

Replace the current student sign-in gate with a public student portal flow where visitors can review the portal overview, choose Internships or Courses, select a course, and submit an unpaid internship application.

## Scope

This phase is limited to the student portal route and its portal-specific components and API. The existing admin dashboard, accept/reject workflow, non-portal website pages, global animation system, and visual design tokens remain unchanged.

## User flow

1. A visitor opens `/student` and sees the portal overview without signing in.
2. The visitor chooses either `Internships` or `Courses` on the same page.
3. `Courses` shows the existing course catalogue.
4. Selecting a course opens an application form for that course.
5. The applicant enters name, email, internship duration in weeks, qualifications, and a CV file.
6. The page states that the internship is unpaid.
7. Submission validates the fields and currently returns a success state only; no email, database, or admin dashboard integration is built in this phase.
8. The success state thanks the applicant by name and says the form has been submitted and confirmation will follow later.

## Technical approach

- Remove the `/student` server-side email-session gate from the user-visible flow.
- Keep course data in the existing `src/lib/portal.ts` model and add only the minimum application-specific types/data needed by the form.
- Replace the current authenticated `StudentPortal` presentation with a public portal shell containing the two choices, course selection, and application form.
- Add a portal application endpoint that validates multipart form fields and returns a structured success response without persistence. The endpoint is intentionally shaped so a later admin-storage implementation can replace the no-persistence behavior.
- Preserve the existing site classes, CSS variables, typography, spacing language, and animation conventions.

## Validation and error behavior

- Name, valid email, duration, qualifications, and CV are required.
- Duration must be a positive whole number of weeks.
- CV must be a PDF or common document format and must respect a conservative server-side size limit.
- Invalid submissions return field-level errors and keep entered form values where practical.
- Successful submissions clear the form and show the applicant name in the confirmation message.

## Out of scope

- Admin dashboard and accept/reject actions.
- Database or permanent file storage.
- Email delivery or verification links.
- User accounts, sign-up, sign-in, and sign-out.
- Changes to unrelated routes or the global design system.
