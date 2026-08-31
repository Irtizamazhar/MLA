"use server";

import { redirect } from "next/navigation";

import { db } from "@/lib/db";
import { createSession, destroySession, logActivity, verifyPassword } from "@/lib/admin-auth";

export type SignInState = { error?: string };

export async function signIn(_prev: SignInState, form: FormData): Promise<SignInState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");

  if (!email || !password) return { error: "Enter your email and password." };

  const user = await db.adminUser.findUnique({ where: { email } });

  // Same message either way: saying which half was wrong tells an attacker
  // which addresses are real.
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return { error: "Those details were not recognised." };
  }

  await createSession(user.id);
  await logActivity(user.id, "signed-in", "Session", `${user.name} signed in`);

  redirect("/admin");
}

export async function signOut(): Promise<void> {
  await destroySession();
  redirect("/admin/login");
}
