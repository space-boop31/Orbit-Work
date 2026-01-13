const taskService = require("../services/taskService");

async function createTask(req, res, next) {
  try {
    const task = await taskService.createTask(req.body, req.user.userId);
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
}

async function getTasks(req, res, next) {
  try {
    const tasks = await taskService.getTasksForUser(req.user.userId, req.user.role);
    res.json(tasks);
  } catch (error) {
    next(error);
  }
}

async function updateTask(req, res, next) {
  try {
    const { id } = req.params;
    const task = await taskService.updateTask(
      id,
      req.body,
      req.user.userId,
      req.user.role
    );
    res.json(task);
  } catch (error) {
    if (error.message === "Task not found") {
      return res.status(404).json({ error: error.message });
    }
    if (error.message.includes("can only")) {
      return res.status(403).json({ error: error.message });
    }
    next(error);
  }
}

async function deleteTask(req, res, next) {
  try {
    const { id } = req.params;
    const result = await taskService.deleteTask(id);
    res.json(result);
  } catch (error) {
    if (error.message === "Task not found") {
      return res.status(404).json({ error: error.message });
    }
    next(error);
  }
}

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
};
