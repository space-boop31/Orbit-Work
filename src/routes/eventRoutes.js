const express = require("express");
const {
  createEventHandler,
  listEventsHandler,
  deleteEventHandler,
} = require("../controllers/eventController");
const authMiddleware = require("../middlewares/auth");
const { allowRoles } = require("../middlewares/role");

const router = express.Router();

router.use(authMiddleware);

router.post("/", allowRoles("EMPLOYER"), createEventHandler);
router.get("/", listEventsHandler);
router.delete("/:id", deleteEventHandler);

module.exports = router;

