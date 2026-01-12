import type { Request } from "express";

export function requireSessionUserId(req: Request): string {
  const userId = req.session.userId;
  if (!userId) throw Object.assign(new Error("Not authenticated"), { status: 401 });
  return userId;
}

export function requireParam(req: Request, key: string): string {
  const val = (req.params as Record<string, string | undefined>)[key];
  if (!val) throw Object.assign(new Error(`Missing param: ${key}`), { status: 400 });
  return val;
}
