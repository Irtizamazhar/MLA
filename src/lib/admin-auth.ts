import "server-only";

import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";

import { db } from "@/lib/db";

/**
 * Admin sessions, held in the database rather than in a signed cookie.
 *
 * The student portal signs a cookie and trusts it, which is fine for read-only
 * access. An admin can change what the public site says, so a session has to be
 * revocable: deleting the row signs that browser out immediately, and a stolen
 * cookie stops working the moment the row is gone.
 */

export const ADMIN_COOKIE = "mla_admin";

const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const BCRYPT_ROUNDS = 12;

export type AdminIdentity = {
  id: string;
  email: string;
  name: string;
  role: string;
};

export function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, BCRYPT_ROUNDS);
}

export function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

/**
 * Signs the user in and returns nothing — the cookie is the whole result.
 * Called only from server actions and route handlers, where writing one is allowed.
 */
export async function createSession(userId: string): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await db.adminSession.create({ data: { token, userId, expiresAt } });
  await db.adminUser.update({ where: { id: userId }, data: { lastLoginAt: new Date() } });

  const jar = await cookies();
  jar.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

/** Returns the signed-in admin, or null. Expired rows are cleaned up on the way past. */
export async function getAdmin(): Promise<AdminIdentity | null> {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE)?.value;
  if (!token) return null;

  const session = await db.adminSession.findUnique({
    where: { token },
    include: { user: true },
  });
  if (!session) return null;

  if (session.expiresAt.getTime() < Date.now()) {
    await db.adminSession.delete({ where: { id: session.id } }).catch(() => {});
    return null;
  }

  return {
    id: session.user.id,
    email: session.user.email,
    name: session.user.name,
    role: session.user.role,
  };
}

export async function destroySession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE)?.value;

  if (token) {
    await db.adminSession.deleteMany({ where: { token } });
  }
  jar.delete(ADMIN_COOKIE);
}

/**
 * Records who changed what. Failures are swallowed deliberately: an audit write
 * that throws must not roll back the edit the admin just made.
 */
export async function logActivity(
  userId: string | null,
  action: string,
  entity: string,
  summary: string,
): Promise<void> {
  await db.activityLog.create({ data: { userId, action, entity, summary } }).catch(() => {});
}
