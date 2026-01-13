const express = require("express");
const {
  createTodoHandler,
  listTodosHandler,
  updateTodoHandler,
  deleteTodoHandler,
} = require("../controllers/todoController");
const authMiddleware = require("../middlewares/auth");

const router = express.Router();

router.use(authMiddleware);

router.post("/", createTodoHandler);
router.get("/", listTodosHandler);
router.patch("/:id", updateTodoHandler);
router.delete("/:id", deleteTodoHandler);

module.exports = router;

