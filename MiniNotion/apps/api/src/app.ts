import "dotenv/config";
import express from "express";
import cors from "cors";
import session from "express-session";
import { RedisStore } from "connect-redis";

import { redisClient } from "./db/redis.js";
import { authRouter } from "./modules/auth/auth.routes.js";
import { listsRouter } from "./modules/lists/lists.routes.js";
import { todosRouter } from "./modules/todos/todos.routes.js";

export const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

const redisStore = new RedisStore({
  client: redisClient,
  prefix: "sess:",
});

app.use(
  session({
    name: "sid", 
    store: redisStore,
    secret: process.env.SESSION_SECRET || "dev-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: false, 
      maxAge: 1000 * 60 * 60 * 24 * 7, 
    },
  })
);

app.get("/health", (req, res) => res.json({ ok: true }));

app.use("/api/auth", authRouter);
app.use("/api/lists", listsRouter);
app.use("/api/todos", todosRouter);
