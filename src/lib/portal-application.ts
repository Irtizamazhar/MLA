import { COURSES } from "@/lib/portal";

export type InternshipApplicationFields = {
  name: string;
  email: string;
  durationWeeks: string;
  qualifications: string;
  courseId: string;
};

export type ApplicationValidation =
  | { ok: true; fields: InternshipApplicationFields; cv: File }
  | { ok: false; errors: Record<string, string> };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_CV_BYTES = 5 * 1024 * 1024;
const CV_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

export function validateInternshipApplication(formData: FormData): ApplicationValidation {
  const fields: InternshipApplicationFields = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    durationWeeks: String(formData.get("durationWeeks") ?? "").trim(),
    qualifications: String(formData.get("qualifications") ?? "").trim(),
    courseId: String(formData.get("courseId") ?? "").trim(),
  };
  const errors: Record<string, string> = {};
  const cv = formData.get("cv");

  if (!fields.name) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(fields.email)) errors.email = "Please enter a valid email address.";
  if (!/^\d+$/.test(fields.durationWeeks) || Number(fields.durationWeeks) < 1) {
    errors.durationWeeks = "Enter the number of weeks as a positive whole number.";
  }
  if (!fields.qualifications) errors.qualifications = "Please tell us about your qualifications.";
  if (!COURSES.some((course) => course.id === fields.courseId)) {
    errors.courseId = "Please select a course.";
  }
  if (!(cv instanceof File) || cv.size === 0) {
    errors.cv = "Please attach your CV.";
  } else if (!CV_TYPES.has(cv.type) || cv.size > MAX_CV_BYTES) {
    errors.cv = "Attach a PDF or Word document up to 5 MB.";
  }

  return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true, fields, cv: cv as File };
}
