const express = require("express");
const { z } = require("zod");
const taskController = require("../controllers/taskController");
const authMiddleware = require("../middlewares/auth");
const allowRoles = require("../middlewares/role");
const validate = require("../middlewares/validate");

const router = express.Router();

const createTaskSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
  status: z.enum(["PENDING", "IN_PROGRESS", "COMPLETED"]).optional(),
  dueDate: z.string().optional(),
  assignedToUserIds: z.array(z.string()).optional(),
});

const updateTaskSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
  status: z.enum(["PENDING", "IN_PROGRESS", "COMPLETED"]).optional(),
  dueDate: z.string().optional(),
  assignedToUserIds: z.array(z.string()).optional(),
});

router.post(
  "/",
  authMiddleware,
  allowRoles("EMPLOYER"),
  validate(createTaskSchema),
  taskController.createTask
);
router.get("/", authMiddleware, taskController.getTasks);
router.patch("/:id", authMiddleware, validate(updateTaskSchema), taskController.updateTask);
router.delete("/:id", authMiddleware, allowRoles("EMPLOYER"), taskController.deleteTask);

module.exports = router;
