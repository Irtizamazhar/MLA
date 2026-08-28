import { NextResponse } from "next/server";

import { validateInternshipApplication } from "@/lib/portal-application";

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Please submit the application again.", fields: {} },
      { status: 400 },
    );
  }

  const result = validateInternshipApplication(formData);
  if (!result.ok) {
    return NextResponse.json(
      { error: "Please correct the highlighted fields.", fields: result.errors },
      { status: 400 },
    );
  }

  // Temporary behavior: persistence and admin-dashboard integration come later.
  return NextResponse.json({ ok: true });
}
