const prisma = require("../prisma");

async function createEvent(data, employerId) {
  const { title, date, scope, participantIds = [] } = data;

  return prisma.event.create({
    data: {
      title,
      date: new Date(date),
      scope,
      createdBy: { connect: { id: employerId } },
      participants: {
        connect: participantIds.map((id) => ({ id })),
      },
    },
    include: {
      participants: true,
      createdBy: true,
    },
  });
}

async function listEventsForUser(user) {
  if (user.role === "EMPLOYER") {
    return prisma.event.findMany({
      orderBy: { date: "asc" },
      include: { participants: true, createdBy: true },
    });
  }

  return prisma.event.findMany({
    where: {
      OR: [
        { scope: "COMPANY" },
        {
          participants: {
            some: { id: user.id },
          },
        },
      ],
    },
    orderBy: { date: "asc" },
    include: { participants: true, createdBy: true },
  });
}

async function deleteEvent(id) {
  return prisma.event.delete({ where: { id } });
}

module.exports = {
  createEvent,
  listEventsForUser,
  deleteEvent,
};

