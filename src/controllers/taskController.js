const { z } = require("zod");
const {
  createTask,
  listTasksForUser,
  updateTask,
  deleteTask,
} = require("../services/taskService");

const createTaskSchema = z.object({
  body: z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]).default("MEDIUM"),
    status: z.enum(["PENDING", "IN_PROGRESS", "COMPLETED"]).default("PENDING"),
    dueDate: z.string().datetime().optional(),
    assignedToUserIds: z.array(z.string()).optional(),
  }),
});

const updateTaskSchema = z.object({
  body: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
    status: z.enum(["PENDING", "IN_PROGRESS", "COMPLETED"]).optional(),
    dueDate: z.string().datetime().optional(),
    assignedToUserIds: z.array(z.string()).optional(),
  }),
});

async function createTaskHandler(req, res, next) {
  try {
    const { body } = createTaskSchema.parse({ body: req.body });
    const task = await createTask(body, req.user.id);
    res.status(201).json({ task });
  } catch (err) {
    next(err);
  }
}

async function listTasksHandler(req, res, next) {
  try {
    const tasks = await listTasksForUser(req.user);
    res.json({ tasks });
  } catch (err) {
    next(err);
  }
}

async function updateTaskHandler(req, res, next) {
  try {
    const { body } = updateTaskSchema.parse({ body: req.body });
    const { id } = req.params;

    const updates = { ...body };
    if (body.dueDate) {
      updates.dueDate = new Date(body.dueDate);
    }
    if (body.assignedToUserIds) {
      updates.assignedTo = {
        set: body.assignedToUserIds.map((uid) => ({ id: uid })),
      };
      delete updates.assignedToUserIds;
    }

    const task = await updateTask(id, req.user, updates);
    res.json({ task });
  } catch (err) {
    next(err);
  }
}

async function deleteTaskHandler(req, res, next) {
  try {
    const { id } = req.params;
    if (req.user.role !== "EMPLOYER") {
      return res.status(403).json({ message: "Only employers can delete tasks" });
    }
    await deleteTask(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createTaskHandler,
  listTasksHandler,
  updateTaskHandler,
  deleteTaskHandler,
};

