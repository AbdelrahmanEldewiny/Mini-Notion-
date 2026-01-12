import { Router } from "express";
import { requireAuth } from "../../middleware/requireAuth.js";
import {
  createListController,
  getListsController,
  createTodoForListController,
  getTodosForListController,
  updateListController,
  deleteListController,
} from "./lists.controller.js";

export const listsRouter = Router();

listsRouter.use(requireAuth);

listsRouter.get("/", getListsController);
listsRouter.post("/", createListController);

// Todos under a list
listsRouter.get("/:listId/todos", getTodosForListController);
listsRouter.post("/:listId/todos", createTodoForListController);
listsRouter.patch("/:listId", updateListController);
listsRouter.delete("/:listId", deleteListController);
