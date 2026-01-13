const express = require("express");
const { z } = require("zod");
const authController = require("../controllers/authController");
const authMiddleware = require("../middlewares/auth");
const validate = require("../middlewares/validate");

const router = express.Router();

const registerSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["EMPLOYER", "EMPLOYEE"]),
  department: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

router.post("/register", validate(registerSchema), authController.register);
router.post("/login", validate(loginSchema), authController.login);
router.get("/me", authMiddleware, authController.getMe);

module.exports = router;
