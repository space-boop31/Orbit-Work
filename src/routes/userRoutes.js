const express = require("express");
const { getUsers, getUser } = require("../controllers/userController");
const authMiddleware = require("../middlewares/auth");
const { allowRoles } = require("../middlewares/role");

const router = express.Router();

router.use(authMiddleware);

router.get("/", allowRoles("EMPLOYER"), getUsers);
router.get("/:id", getUser);

module.exports = router;

