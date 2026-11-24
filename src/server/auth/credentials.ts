import bcrypt from "bcryptjs";
import { createHash, timingSafeEqual } from "node:crypto";

function getAuthEnv() {
  const email = process.env.ADMIN_EMAIL;
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;

  if (!email || !passwordHash) {
    throw new Error("Missing ADMIN_EMAIL or ADMIN_PASSWORD_HASH");
  }

  return { email, passwordHash };
}

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

function safeEqual(a: string, b: string) {
  return timingSafeEqual(digest(a), digest(b));
}

export async function verifyCredentials(email: string, password: string) {
  const env = getAuthEnv();

  const emailMatches = safeEqual(
    email.trim().toLowerCase(),
    env.email.trim().toLowerCase(),
  );
  const passwordMatches = await bcrypt.compare(password, env.passwordHash);

  return emailMatches && passwordMatches;
}
