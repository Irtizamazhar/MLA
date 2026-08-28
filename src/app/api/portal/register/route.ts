import { NextResponse } from "next/server";

import { COURSES } from "@/lib/portal";

export async function POST(request: Request) {
  let data: FormData;
  try { data = await request.formData(); } catch { return NextResponse.json({ error: "Please submit the form again.", fields: {} }, { status: 400 }); }
  const fields = ["name", "email", "courseId", "gender", "location", "cnic", "durationWeeks"];
  const errors: Record<string, string> = {};
  for (const field of fields) if (!String(data.get(field) ?? "").trim()) errors[field] = "This field is required.";
  const email = String(data.get("email") ?? "").trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email address.";
  if (String(data.get("cnic") ?? "") && !/^\d{5}-\d{7}-\d$/.test(String(data.get("cnic")))) errors.cnic = "Use the format 12345-1234567-1.";
  if (!COURSES.some((course) => course.id === data.get("courseId"))) errors.courseId = "Please select a course.";
  if (Object.keys(errors).length) return NextResponse.json({ error: "Please correct the highlighted fields.", fields: errors }, { status: 400 });
  return NextResponse.json({ ok: true });
}
