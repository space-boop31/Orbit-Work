const todoService = require("../services/todoService");

async function createTodo(req, res, next) {
  try {
    const todo = await todoService.createTodo(req.body, req.user.userId);
    res.status(201).json(todo);
  } catch (error) {
    next(error);
  }
}

async function getTodos(req, res, next) {
  try {
    const todos = await todoService.getTodosForUser(req.user.userId, req.user.role);
    res.json(todos);
  } catch (error) {
    next(error);
  }
}

async function updateTodo(req, res, next) {
  try {
    const { id } = req.params;
    const todo = await todoService.updateTodo(
      id,
      req.body,
      req.user.userId,
      req.user.role
    );
    res.json(todo);
  } catch (error) {
    if (error.message === "Todo not found") {
      return res.status(404).json({ error: error.message });
    }
    if (error.message.includes("can only")) {
      return res.status(403).json({ error: error.message });
    }
    next(error);
  }
}

async function deleteTodo(req, res, next) {
  try {
    const { id } = req.params;
    const result = await todoService.deleteTodo(id, req.user.userId, req.user.role);
    res.json(result);
  } catch (error) {
    if (error.message === "Todo not found") {
      return res.status(404).json({ error: error.message });
    }
    if (error.message.includes("can only")) {
      return res.status(403).json({ error: error.message });
    }
    next(error);
  }
}

module.exports = {
  createTodo,
  getTodos,
  updateTodo,
  deleteTodo,
};
