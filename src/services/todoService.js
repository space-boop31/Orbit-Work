const prisma = require("../prisma");

async function createTodo(todoData, userId) {
  const { title, taskId } = todoData;

  const todo = await prisma.todo.create({
    data: {
      title,
      userId,
      taskId: taskId || null,
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      task: {
        select: {
          id: true,
          title: true,
        },
      },
    },
  });

  return todo;
}

async function getTodosForUser(userId, userRole) {
  if (userRole === "EMPLOYER") {
    return prisma.todo.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        task: {
          select: {
            id: true,
            title: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  return prisma.todo.findMany({
    where: {
      userId,
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      task: {
        select: {
          id: true,
          title: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

async function updateTodo(todoId, updateData, userId, userRole) {
  const todo = await prisma.todo.findUnique({
    where: { id: todoId },
  });

  if (!todo) {
    throw new Error("Todo not found");
  }

  if (userRole === "EMPLOYEE" && todo.userId !== userId) {
    throw new Error("You can only update your own todos");
  }

  return prisma.todo.update({
    where: { id: todoId },
    data: {
      title: updateData.title !== undefined ? updateData.title : todo.title,
      completed: updateData.completed !== undefined ? updateData.completed : todo.completed,
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      task: {
        select: {
          id: true,
          title: true,
        },
      },
    },
  });
}

async function deleteTodo(todoId, userId, userRole) {
  const todo = await prisma.todo.findUnique({
    where: { id: todoId },
  });

  if (!todo) {
    throw new Error("Todo not found");
  }

  if (userRole === "EMPLOYEE" && todo.userId !== userId) {
    throw new Error("You can only delete your own todos");
  }

  await prisma.todo.delete({
    where: { id: todoId },
  });

  return { message: "Todo deleted successfully" };
}

module.exports = {
  createTodo,
  getTodosForUser,
  updateTodo,
  deleteTodo,
};
