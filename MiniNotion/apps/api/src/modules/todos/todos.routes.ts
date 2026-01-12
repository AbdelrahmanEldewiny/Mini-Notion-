import { Router } from "express";
import { requireAuth } from "../../middleware/requireAuth.js";
import { deleteTodoController, updateTodoController } from "./todos.controller.js";

export const todosRouter = Router();

todosRouter.use(requireAuth);

todosRouter.patch("/:todoId", updateTodoController);
todosRouter.delete("/:todoId", deleteTodoController);
