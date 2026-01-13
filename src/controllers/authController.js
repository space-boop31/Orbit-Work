const { z } = require("zod");
const { registerUser, loginUser } = require("../services/authService");

const registerSchema = z.object({
  body: z.object({
    name: z.string().min(1),
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(["EMPLOYER", "EMPLOYEE"]),
    department: z.string().optional(),
  }),
});

const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(1),
  }),
});

async function register(req, res, next) {
  try {
    const { body } = registerSchema.parse({ body: req.body });
    const result = await registerUser(body);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { body } = loginSchema.parse({ body: req.body });
    const result = await loginUser(body);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

async function me(req, res) {
  const { password, ...safeUser } = req.user;
  res.json({ user: safeUser });
}

module.exports = {
  register,
  login,
  me,
};

