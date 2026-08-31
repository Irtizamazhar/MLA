/**
 * Creates or updates an admin account.
 *
 *   npx tsx prisma/create-admin.ts <email> <name> <password>
 *
 * Re-running with the same email changes that account's password, which is how
 * a password is reset. Kept out of the seed on purpose: seeding is safe to
 * re-run and rebuilds content, while accounts are credentials and should only
 * ever be made deliberately.
 */

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const [email, name, password] = process.argv.slice(2);

  if (!email || !name || !password) {
    throw new Error("Usage: npx tsx prisma/create-admin.ts <email> <name> <password>");
  }
  if (password.length < 8) {
    throw new Error("Password must be at least 8 characters.");
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const key = email.trim().toLowerCase();

  const user = await prisma.adminUser.upsert({
    where: { email: key },
    update: { name, passwordHash },
    create: { email: key, name, passwordHash, role: "admin" },
  });

  console.log(`Admin ready: ${user.name} <${user.email}>`);
  console.log("Sign in at /admin/login");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error instanceof Error ? error.message : error);
    await prisma.$disconnect();
    process.exit(1);
  });
