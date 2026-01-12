import { prisma } from "../../db/prisma.js";

async function assertTodoOwner(todoId: string, userId: string) {
  const todo = await prisma.todo.findFirst({
    where: { id: todoId, list: { userId } },
    select: { id: true, title: true, completed: true, listId: true },
  });
  if (!todo) throw Object.assign(new Error("Todo not found"), { status: 404 });
  return todo;
}

export async function updateTodoService(
  todoId: string,
  userId: string,
  dto: { title?: string; completed?: boolean }
) {
  await assertTodoOwner(todoId, userId);

  const data: { title?: string; completed?: boolean } = {};
  if (dto.title !== undefined) {
    const title = String(dto.title).trim();
    data.title = title === "" ? "Untitled" : title;
  }
  if (dto.completed !== undefined) data.completed = Boolean(dto.completed);

  return prisma.todo.update({
    where: { id: todoId },
    data,
    select: { id: true, title: true, completed: true, listId: true },
  });
}

export async function deleteTodoService(todoId: string, userId: string) {
  await assertTodoOwner(todoId, userId);
  await prisma.todo.delete({ where: { id: todoId } });
  return { ok: true };
}
