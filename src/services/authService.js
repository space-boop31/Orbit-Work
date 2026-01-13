const bcrypt = require("bcryptjs");
const prisma = require("../prisma");
const { signToken } = require("../utils/jwt");

async function registerUser({ name, email, password, role, department }) {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    const error = new Error("Email is already registered");
    error.status = 400;
    throw error;
  }

  const hashed = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashed,
      role,
      department,
    },
  });

  const token = signToken({ userId: user.id, role: user.role });

  const { password: _, ...safeUser } = user;
  return { user: safeUser, token };
}

async function loginUser({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    const error = new Error("Invalid email or password");
    error.status = 401;
    throw error;
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    const error = new Error("Invalid email or password");
    error.status = 401;
    throw error;
  }

  const token = signToken({ userId: user.id, role: user.role });
  const { password: _, ...safeUser } = user;
  return { user: safeUser, token };
}

module.exports = {
  registerUser,
  loginUser,
};

