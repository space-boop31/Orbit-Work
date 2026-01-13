const prisma = require("../prisma");

async function createTask(taskData, createdById) {
  const { title, description, priority, status, dueDate, assignedToUserIds } = taskData;

  const task = await prisma.task.create({
    data: {
      title,
      description,
      priority: priority || "MEDIUM",
      status: status || "PENDING",
      dueDate: dueDate ? new Date(dueDate) : null,
      createdById,
      assignedTo: {
        connect: assignedToUserIds?.map((id) => ({ id })) || [],
      },
    },
    include: {
      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      assignedTo: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  return task;
}

async function getTasksForUser(userId, userRole) {
  if (userRole === "EMPLOYER") {
    return prisma.task.findMany({
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        assignedTo: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  return prisma.task.findMany({
    where: {
      assignedTo: {
        some: {
          id: userId,
        },
      },
    },
    include: {
      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      assignedTo: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

async function updateTask(taskId, updateData, userId, userRole) {
  const task = await prisma.task.findUnique({
    where: { id: taskId },
    include: {
      assignedTo: true,
    },
  });

  if (!task) {
    throw new Error("Task not found");
  }

  if (userRole === "EMPLOYEE") {
    const isAssigned = task.assignedTo.some((user) => user.id === userId);
    if (!isAssigned) {
      throw new Error("You can only update tasks assigned to you");
    }

    if (updateData.status === undefined) {
      throw new Error("Employees can only update task status");
    }

    return prisma.task.update({
      where: { id: taskId },
      data: {
        status: updateData.status,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        assignedTo: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  const updatePayload = {};
  if (updateData.title !== undefined) updatePayload.title = updateData.title;
  if (updateData.description !== undefined) updatePayload.description = updateData.description;
  if (updateData.priority !== undefined) updatePayload.priority = updateData.priority;
  if (updateData.status !== undefined) updatePayload.status = updateData.status;
  if (updateData.dueDate !== undefined) {
    updatePayload.dueDate = updateData.dueDate ? new Date(updateData.dueDate) : null;
  }

  if (updateData.assignedToUserIds !== undefined) {
    await prisma.task.update({
      where: { id: taskId },
      data: {
        assignedTo: {
          set: updateData.assignedToUserIds.map((id) => ({ id })),
        },
      },
    });
  }

  return prisma.task.update({
    where: { id: taskId },
    data: updatePayload,
    include: {
      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      assignedTo: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
}

async function deleteTask(taskId) {
  const task = await prisma.task.findUnique({
    where: { id: taskId },
  });

  if (!task) {
    throw new Error("Task not found");
  }

  await prisma.task.delete({
    where: { id: taskId },
  });

  return { message: "Task deleted successfully" };
}

module.exports = {
  createTask,
  getTasksForUser,
  updateTask,
  deleteTask,
};
