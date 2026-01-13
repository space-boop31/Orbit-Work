const express = require("express");
const { z } = require("zod");
const eventController = require("../controllers/eventController");
const authMiddleware = require("../middlewares/auth");
const allowRoles = require("../middlewares/role");
const validate = require("../middlewares/validate");

const router = express.Router();

const createEventSchema = z.object({
  title: z.string().min(1),
  date: z.string(),
  scope: z.enum(["COMPANY", "TEAM"]).optional(),
  participantIds: z.array(z.string()).optional(),
});

router.post(
  "/",
  authMiddleware,
  allowRoles("EMPLOYER"),
  validate(createEventSchema),
  eventController.createEvent
);
router.get("/", authMiddleware, eventController.getEvents);
router.delete("/:id", authMiddleware, allowRoles("EMPLOYER"), eventController.deleteEvent);

module.exports = router;
