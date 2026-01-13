const prisma = require("../prisma");

async function createTodo({ title, taskId }, userId) {
  return prisma.todo.create({
    data: {
      title,
      user: { connect: { id: userId } },
      task: taskId ? { connect: { id: taskId } } : undefined,
    },
  });
}

async function listTodosForUser(user) {
  if (user.role === "EMPLOYER") {
    return prisma.todo.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  return prisma.todo.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });
}

async function updateTodo(id, user, updates) {
  const todo = await prisma.todo.findUnique({ where: { id } });
  if (!todo) {
    const error = new Error("Todo not found");
    error.status = 404;
    throw error;
  }

  if (user.role !== "EMPLOYER" && todo.userId !== user.id) {
    const error = new Error("You can only update your own todos");
    error.status = 403;
    throw error;
  }

  return prisma.todo.update({
    where: { id },
    data: updates,
  });
}

async function deleteTodo(id, user) {
  const todo = await prisma.todo.findUnique({ where: { id } });
  if (!todo) {
    const error = new Error("Todo not found");
    error.status = 404;
    throw error;
  }

  if (user.role !== "EMPLOYER" && todo.userId !== user.id) {
    const error = new Error("You can only delete your own todos");
    error.status = 403;
    throw error;
  }

  return prisma.todo.delete({ where: { id } });
}

module.exports = {
  createTodo,
  listTodosForUser,
  updateTodo,
  deleteTodo,
};

