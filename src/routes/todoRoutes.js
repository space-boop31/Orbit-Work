const express = require("express");
const { z } = require("zod");
const todoController = require("../controllers/todoController");
const authMiddleware = require("../middlewares/auth");
const validate = require("../middlewares/validate");

const router = express.Router();

const createTodoSchema = z.object({
  title: z.string().min(1),
  taskId: z.string().optional(),
});

const updateTodoSchema = z.object({
  title: z.string().min(1).optional(),
  completed: z.boolean().optional(),
});

router.post("/", authMiddleware, validate(createTodoSchema), todoController.createTodo);
router.get("/", authMiddleware, todoController.getTodos);
router.patch("/:id", authMiddleware, validate(updateTodoSchema), todoController.updateTodo);
router.delete("/:id", authMiddleware, todoController.deleteTodo);

module.exports = router;
