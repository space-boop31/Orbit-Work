const { listUsers, getUserById } = require("../services/userService");

async function getUsers(req, res, next) {
  try {
    const users = await listUsers();
    res.json({ users });
  } catch (err) {
    next(err);
  }
}

async function getUser(req, res, next) {
  try {
    const { id } = req.params;

    if (req.user.role !== "EMPLOYER" && req.user.id !== id) {
      return res.status(403).json({ message: "You can only view your own profile" });
    }

    const user = await getUserById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ user });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getUsers,
  getUser,
};

