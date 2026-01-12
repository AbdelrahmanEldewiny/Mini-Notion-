import { Router } from "express";
import {
  loginController,
  logoutController,
  meController,
  registerController,
} from "./auth.controller.js";

export const authRouter = Router();

authRouter.post("/register", registerController);
authRouter.post("/login", loginController);
authRouter.get("/me", meController);
authRouter.post("/logout", logoutController);
