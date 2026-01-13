const prisma = require("../prisma");

async function createTask(data, employerId) {
  const { title, description, priority, status, dueDate, assignedToUserIds = [] } = data;

  return prisma.task.create({
    data: {
      title,
      description,
      priority,
      status,
      dueDate: dueDate ? new Date(dueDate) : null,
      createdBy: { connect: { id: employerId } },
      assignedTo: {
        connect: assignedToUserIds.map((id) => ({ id })),
      },
    },
    include: {
      assignedTo: true,
      createdBy: true,
    },
  });
}

async function listTasksForUser(user) {
  if (user.role === "EMPLOYER") {
    return prisma.task.findMany({
      orderBy: { createdAt: "desc" },
      include: { assignedTo: true, createdBy: true },
    });
  }

  return prisma.task.findMany({
    where: {
      assignedTo: {
        some: {
          id: user.id,
        },
      },
    },
    orderBy: { createdAt: "desc" },
    include: { assignedTo: true, createdBy: true },
  });
}

async function updateTask(taskId, user, updates) {
  const existing = await prisma.task.findUnique({
    where: { id: taskId },
    include: { assignedTo: true },
  });

  if (!existing) {
    const error = new Error("Task not found");
    error.status = 404;
    throw error;
  }

  if (user.role !== "EMPLOYER") {
    const isAssigned = existing.assignedTo.some((u) => u.id === user.id);
    if (!isAssigned) {
      const error = new Error("You can only update tasks assigned to you");
      error.status = 403;
      throw error;
    }
  }

  const allowedUpdates = user.role === "EMPLOYER"
    ? updates
    : { status: updates.status };

  return prisma.task.update({
    where: { id: taskId },
    data: allowedUpdates,
    include: { assignedTo: true, createdBy: true },
  });
}

async function deleteTask(taskId) {
  return prisma.task.delete({
    where: { id: taskId },
  });
}

module.exports = {
  createTask,
  listTasksForUser,
  updateTask,
  deleteTask,
};

