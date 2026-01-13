const express = require("express");
const userController = require("../controllers/userController");
const authMiddleware = require("../middlewares/auth");
const allowRoles = require("../middlewares/role");

const router = express.Router();

router.get("/", authMiddleware, allowRoles("EMPLOYER"), userController.getAllUsers);
router.get("/:id", authMiddleware, userController.getUserById);

module.exports = router;
