const prisma = require("../prisma");

async function createEvent(eventData, createdById) {
  const { title, date, scope, participantIds } = eventData;

  const event = await prisma.event.create({
    data: {
      title,
      date: new Date(date),
      scope: scope || "COMPANY",
      createdById,
      participants: {
        connect: participantIds?.map((id) => ({ id })) || [],
      },
    },
    include: {
      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      participants: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  return event;
}

async function getEventsForUser(userId, userRole) {
  if (userRole === "EMPLOYER") {
    return prisma.event.findMany({
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        participants: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        date: "asc",
      },
    });
  }

  return prisma.event.findMany({
    where: {
      OR: [
        { scope: "COMPANY" },
        {
          participants: {
            some: {
              id: userId,
            },
          },
        },
      ],
    },
    include: {
      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      participants: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
    orderBy: {
      date: "asc",
    },
  });
}

async function deleteEvent(eventId) {
  const event = await prisma.event.findUnique({
    where: { id: eventId },
  });

  if (!event) {
    throw new Error("Event not found");
  }

  await prisma.event.delete({
    where: { id: eventId },
  });

  return { message: "Event deleted successfully" };
}

module.exports = {
  createEvent,
  getEventsForUser,
  deleteEvent,
};
