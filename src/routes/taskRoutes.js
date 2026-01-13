const express = require("express");
const {
  createTaskHandler,
  listTasksHandler,
  updateTaskHandler,
  deleteTaskHandler,
} = require("../controllers/taskController");
const authMiddleware = require("../middlewares/auth");
const { allowRoles } = require("../middlewares/role");

const router = express.Router();

router.use(authMiddleware);

router.post("/", allowRoles("EMPLOYER"), createTaskHandler);
router.get("/", listTasksHandler);
router.patch("/:id", updateTaskHandler);
router.delete("/:id", deleteTaskHandler);

module.exports = router;

