import { prisma } from "../../db/prisma.js";

export async function getListsService(userId: string) {
  return prisma.list.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true },
  });
}

export async function createListService(userId: string, dto: { name: string }) {
  const name = String(dto?.name ?? "").trim();
  if (!name) throw Object.assign(new Error("Name is required"), { status: 400 });

  return prisma.list.create({
    data: { name, userId },
    select: { id: true, name: true },
  });
}


export async function getTodosForListService(listId: string, userId: string) {
  await assertListOwner(listId, userId);

  return prisma.todo.findMany({
    where: { listId },
    orderBy: { createdAt: "desc" },
    select: { id: true, title: true, completed: true, listId: true },
  });
}

export async function createTodoForListService(
  listId: string,
  userId: string,
  dto: { title?: string }
) {
  await assertListOwner(listId, userId);

  const title = String(dto?.title ?? "").trim();
  const safeTitle = title === "" ? "Untitled" : title;

  return prisma.todo.create({
    data: { title: safeTitle, listId },
    select: { id: true, title: true, completed: true, listId: true },
  });
}

async function assertListOwner(listId: string, userId: string) {
  const list = await prisma.list.findFirst({
    where: { id: listId, userId },
    select: { id: true },
  });
  if (!list) throw Object.assign(new Error("List not found"), { status: 404 });
  return list;
}

export async function updateListService(
  listId: string,
  userId: string,
  dto: { name?: string }
) {
  await assertListOwner(listId, userId);

  const name = String(dto?.name ?? "").trim();
  if (!name) throw Object.assign(new Error("Name is required"), { status: 400 });

  return prisma.list.update({
    where: { id: listId },
    data: { name },
    select: { id: true, name: true },
  });
}

export async function deleteListService(listId: string, userId: string) {
  await assertListOwner(listId, userId);

  // cascade هيشيل todos لو علاقتك onDelete: Cascade (زي schema عندك)
  await prisma.list.delete({ where: { id: listId } });
  return { ok: true };
}
