const { z } = require("zod");
const {
  createEvent,
  listEventsForUser,
  deleteEvent,
} = require("../services/eventService");

const createEventSchema = z.object({
  body: z.object({
    title: z.string().min(1),
    date: z.string().datetime(),
    scope: z.enum(["COMPANY", "TEAM"]).default("COMPANY"),
    participantIds: z.array(z.string()).optional(),
  }),
});

async function createEventHandler(req, res, next) {
  try {
    const { body } = createEventSchema.parse({ body: req.body });
    const event = await createEvent(body, req.user.id);
    res.status(201).json({ event });
  } catch (err) {
    next(err);
  }
}

async function listEventsHandler(req, res, next) {
  try {
    const events = await listEventsForUser(req.user);
    res.json({ events });
  } catch (err) {
    next(err);
  }
}

async function deleteEventHandler(req, res, next) {
  try {
    const { id } = req.params;
    if (req.user.role !== "EMPLOYER") {
      return res.status(403).json({ message: "Only employers can delete events" });
    }
    await deleteEvent(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createEventHandler,
  listEventsHandler,
  deleteEventHandler,
};

