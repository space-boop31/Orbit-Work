const eventService = require("../services/eventService");

async function createEvent(req, res, next) {
  try {
    const event = await eventService.createEvent(req.body, req.user.userId);
    res.status(201).json(event);
  } catch (error) {
    next(error);
  }
}

async function getEvents(req, res, next) {
  try {
    const events = await eventService.getEventsForUser(req.user.userId, req.user.role);
    res.json(events);
  } catch (error) {
    next(error);
  }
}

async function deleteEvent(req, res, next) {
  try {
    const { id } = req.params;
    const result = await eventService.deleteEvent(id);
    res.json(result);
  } catch (error) {
    if (error.message === "Event not found") {
      return res.status(404).json({ error: error.message });
    }
    next(error);
  }
}

module.exports = {
  createEvent,
  getEvents,
  deleteEvent,
};
