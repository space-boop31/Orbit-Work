const { z } = require("zod");
const {
  createTodo,
  listTodosForUser,
  updateTodo,
  deleteTodo,
} = require("../services/todoService");

const createTodoSchema = z.object({
  body: z.object({
    title: z.string().min(1),
    taskId: z.string().optional(),
  }),
});

const updateTodoSchema = z.object({
  body: z.object({
    title: z.string().optional(),
    completed: z.boolean().optional(),
  }),
});

async function createTodoHandler(req, res, next) {
  try {
    const { body } = createTodoSchema.parse({ body: req.body });
    const todo = await createTodo(body, req.user.id);
    res.status(201).json({ todo });
  } catch (err) {
    next(err);
  }
}

async function listTodosHandler(req, res, next) {
  try {
    const todos = await listTodosForUser(req.user);
    res.json({ todos });
  } catch (err) {
    next(err);
  }
}

async function updateTodoHandler(req, res, next) {
  try {
    const { body } = updateTodoSchema.parse({ body: req.body });
    const { id } = req.params;
    const todo = await updateTodo(id, req.user, body);
    res.json({ todo });
  } catch (err) {
    next(err);
  }
}

async function deleteTodoHandler(req, res, next) {
  try {
    const { id } = req.params;
    await deleteTodo(id, req.user);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createTodoHandler,
  listTodosHandler,
  updateTodoHandler,
  deleteTodoHandler,
};

