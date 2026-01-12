import type { Request, Response } from "express";

import { deleteListService, updateListService } from "./lists.service.js";

import {
  createListService,
  getListsService,
  getTodosForListService,
  createTodoForListService,
} from "./lists.service.js";
import { requireParam, requireSessionUserId } from "../../utils/http.js";

export async function getListsController(req: Request, res: Response) {
  try {
    const userId = requireSessionUserId(req);
    const lists = await getListsService(userId);
    return res.json(lists);
  } catch (err: any) {
    return res.status(err.status || 500).json({ message: err.message || "Server error" });
  }
}

export async function createListController(req: Request, res: Response) {
  try {
    const userId = requireSessionUserId(req);
    const list = await createListService(userId, req.body);
    return res.status(201).json(list);
  } catch (err: any) {
    return res.status(err.status || 500).json({ message: err.message || "Server error" });
  }
}

export async function getTodosForListController(req: Request, res: Response) {
  try {
    const userId = requireSessionUserId(req);
    const listId = requireParam(req, "listId");

    const todos = await getTodosForListService(listId, userId);
    return res.json(todos);
  } catch (err: any) {
    return res.status(err.status || 500).json({ message: err.message || "Server error" });
  }
}

export async function createTodoForListController(req: Request, res: Response) {
  try {
    const userId = requireSessionUserId(req);
    const listId = requireParam(req, "listId");

    const todo = await createTodoForListService(listId, userId, req.body);
    return res.status(201).json(todo);
  } catch (err: any) {
    return res.status(err.status || 500).json({ message: err.message || "Server error" });
  }
}

export async function updateListController(req: Request, res: Response) {
  try {
    const userId = requireSessionUserId(req);
    const listId = requireParam(req, "listId");

    const list = await updateListService(listId, userId, req.body);
    return res.json(list);
  } catch (err: any) {
    return res.status(err.status || 500).json({ message: err.message || "Server error" });
  }
}

export async function deleteListController(req: Request, res: Response) {
  try {
    const userId = requireSessionUserId(req);
    const listId = requireParam(req, "listId");

    const out = await deleteListService(listId, userId);
    return res.json(out);
  } catch (err: any) {
    return res.status(err.status || 500).json({ message: err.message || "Server error" });
  }
}
