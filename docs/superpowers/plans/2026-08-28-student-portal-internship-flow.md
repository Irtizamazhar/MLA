# Public Student Portal Internship Flow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert `/student` into a public course-aware unpaid internship application flow with temporary success-only submission behavior.

**Architecture:** Keep the existing course catalogue and visual system. Replace the authenticated page gate with a client portal shell that controls the Internships/Courses choice, selected course, form, validation, and confirmation. Add a multipart API route that validates the request and returns success without persistence, leaving a clean seam for the future admin dashboard.

**Tech Stack:** Next.js App Router, React 19, TypeScript, existing Tailwind/CSS variable classes, ESLint, Next build.

**Spec:** `docs/superpowers/specs/2026-08-28-student-portal-internship-flow-design.md`

## Global Constraints

- Change only student-portal components, portal data/API, and directly related tests or documentation.
- Do not modify the admin dashboard, unrelated routes, global animations, colors, typography tokens, or existing non-portal behavior.
- `/student` must be usable without sign-in, sign-up, verification links, or session cookies.
- The internship is unpaid and must be stated in the user-facing flow.
- This phase must not persist applications or send email.

---

### Task 1: Define application data and server validation

**Files:**
- Modify: `src/lib/portal.ts`
- Create: `src/lib/portal-application.ts`

**Interfaces:**
- Produce `InternshipApplicationFields` with `name`, `email`, `durationWeeks`, `qualifications`, and `courseId`.
- Produce `validateInternshipApplication(formData: FormData)` returning `{ ok: true, fields }` or `{ ok: false, errors: Record<string, string> }`.
- Preserve the existing `Course` and `COURSES` exports.

- [ ] **Step 1: Add the application field type and course lookup helper.**
- [ ] **Step 2: Implement validation for required fields, email format, positive whole-week duration, known course ID, and CV presence/type/size.**
- [ ] **Step 3: Run `npm run lint` and confirm the new module has no TypeScript/ESLint errors.**

### Task 2: Add the temporary application API route

**Files:**
- Create: `src/app/api/portal/apply/route.ts`
- Modify: `src/lib/portal-application.ts` only if route integration exposes a needed type issue.

**Interfaces:**
- `POST /api/portal/apply` consumes `multipart/form-data`.
- Invalid input returns HTTP 400 with `{ error: "Please correct the highlighted fields.", fields: Record<string, string> }`.
- Valid input returns HTTP 200 with `{ ok: true }` and does not write to storage or send email.

- [ ] **Step 1: Parse `request.formData()` and return a 400 response for malformed multipart requests.**
- [ ] **Step 2: Call the shared validator and return structured field errors.**
- [ ] **Step 3: Return success for valid data while deliberately discarding the temporary application payload.**
- [ ] **Step 4: Run `npm run lint`.**

### Task 3: Replace the authenticated portal presentation

**Files:**
- Modify: `src/app/student/page.tsx`
- Modify or replace: `src/components/ui/StudentPortal.tsx`
- Modify: `src/components/ui/CourseGrid.tsx` only if its current interaction cannot expose a selected course callback without unrelated changes.
- Remove portal-only imports from `src/app/student/page.tsx` after the public flow no longer uses them.

**Interfaces:**
- `StudentPortal` renders public `Internships` and `Courses` choices and accepts no authenticated email requirement.
- Course selection passes the selected `Course` into the application form.
- The page keeps `Navbar`, `Footer`, `ScrollProgress`, `CursorGlow`, and existing layout classes.

- [ ] **Step 1: Remove cookie/session gating and sign-in error handling from the student page.**
- [ ] **Step 2: Render the public portal overview and portal shell for every visitor.**
- [ ] **Step 3: Implement the two same-page choices and preserve the existing course catalogue content/style.**
- [ ] **Step 4: Add the unpaid internship notice and selected-course application entry point.**
- [ ] **Step 5: Run `npm run lint` and `npm run build`.**

### Task 4: Implement the application form and confirmation state

**Files:**
- Create or modify: `src/components/ui/InternshipApplicationForm.tsx`
- Modify: `src/components/ui/StudentPortal.tsx`

**Interfaces:**
- The form submits `FormData` to `/api/portal/apply`.
- Required controls have stable names: `name`, `email`, `durationWeeks`, `qualifications`, `cv`, and hidden/controlled `courseId`.
- On success, the form displays the applicant’s name and a confirmation message; on failure, it displays field errors without losing the entered text.

- [ ] **Step 1: Create the form with accessible labels, required attributes, CV accept hints, and the unpaid-internship copy.**
- [ ] **Step 2: Add pending, field-error, request-error, and success states.**
- [ ] **Step 3: Add a back/change-course action that returns to course selection without leaving `/student`.**
- [ ] **Step 4: Match existing portal card, border, gold accent, spacing, typography, and motion classes.**
- [ ] **Step 5: Run `npm run lint` and `npm run build`.**

### Task 5: Verify the isolated portal behavior

**Files:**
- No production files; use the running app and existing checks.

- [ ] **Step 1: Start the app with `npm run dev`.**
- [ ] **Step 2: Verify `/student` opens without authentication controls or redirects.**
- [ ] **Step 3: Verify both portal choices, course selection, form validation, CV selection, unpaid copy, and applicant-name confirmation.**
- [ ] **Step 4: Verify unrelated routes remain unchanged by running `npm run build` and inspecting the final diff with `git diff --stat` and `git diff -- src/app/student src/components/ui src/lib src/app/api/portal`.**

