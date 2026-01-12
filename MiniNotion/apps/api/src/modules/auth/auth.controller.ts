import type { Request, Response } from "express";
import { loginService, meService, registerService } from "./auth.service.js";

export async function registerController(req: Request, res: Response) {
  try {
    const user = await registerService(req.body);
    return res.status(201).json({ user });
  } catch (err: any) {
    return res.status(err.status || 500).json({ message: err.message || "Server error" });
  }
}

export async function loginController(req: Request, res: Response) {
  try {
    const user = await loginService(req.body);
    req.session.userId = user.id; // يتخزن في Redis store
    return res.status(200).json({ user });
  } catch (err: any) {
    return res.status(err.status || 500).json({ message: err.message || "Server error" });
  }
}

export async function meController(req: Request, res: Response) {
  try {
    const userId = req.session.userId;
    if (!userId) return res.status(401).json({ message: "Not authenticated" });

    const user = await meService(userId);
    return res.json({ user });
  } catch (err: any) {
    return res.status(err.status || 500).json({ message: err.message || "Server error" });
  }
}

export async function logoutController(req: Request, res: Response) {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ message: "Failed to logout" });
    res.clearCookie("sid");
    return res.status(200).json({ ok: true });
  });
}
