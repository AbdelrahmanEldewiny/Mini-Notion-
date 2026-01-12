import bcrypt from "bcrypt";
import { prisma } from "../../db/prisma.js";
import type { LoginDTO, RegisterDTO, PublicUser } from "./auth.types.js";

function toPublicUser(user: { id: string; email: string }): PublicUser {
  return { id: user.id, email: user.email };
}

export async function registerService(dto: RegisterDTO): Promise<PublicUser> {
  const email = dto.email.trim().toLowerCase();
  const password = dto.password;

  if (!email || !email.includes("@")) {
    throw Object.assign(new Error("Invalid email"), { status: 400 });
  }
  if (!password || password.length < 6) {
    throw Object.assign(new Error("Password must be at least 6 chars"), { status: 400 });
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw Object.assign(new Error("Email already in use"), { status: 409 });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: { email, passwordHash },
    select: { id: true, email: true },
  });

  return toPublicUser(user);
}

export async function loginService(dto: LoginDTO): Promise<PublicUser> {
  const email = dto.email.trim().toLowerCase();
  const password = dto.password;

  if (!email || !password) {
    throw Object.assign(new Error("Email and password are required"), { status: 400 });
  }

  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true, email: true, passwordHash: true },
  });

  // نفس الرسالة للأمان
  if (!user) throw Object.assign(new Error("Invalid credentials"), { status: 401 });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) throw Object.assign(new Error("Invalid credentials"), { status: 401 });

  return toPublicUser(user);
}

export async function meService(userId: string): Promise<PublicUser> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true },
  });

  if (!user) throw Object.assign(new Error("User not found"), { status: 404 });

  return toPublicUser(user);
}
