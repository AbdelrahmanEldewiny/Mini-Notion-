import type { Request, Response } from "express";
import { deleteTodoService, updateTodoService } from "./todos.service.js";
import { requireParam, requireSessionUserId } from "../../utils/http.js";

export async function updateTodoController(req: Request, res: Response) {
  try {
    const userId = requireSessionUserId(req);
    const todoId = requireParam(req, "todoId");

    const todo = await updateTodoService(todoId, userId, req.body);
    return res.json(todo);
  } catch (err: any) {
    return res.status(err.status || 500).json({ message: err.message || "Server error" });
  }
}

export async function deleteTodoController(req: Request, res: Response) {
  try {
    const userId = requireSessionUserId(req);
    const todoId = requireParam(req, "todoId");

    const out = await deleteTodoService(todoId, userId);
    return res.json(out);
  } catch (err: any) {
    return res.status(err.status || 500).json({ message: err.message || "Server error" });
  }
}
