const { PrismaClient, Role, TaskPriority, TaskStatus, EventScope } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding OrbitWork data...");

  const passwordHash = await bcrypt.hash("password123", 10);

  const employer = await prisma.user.upsert({
    where: { email: "employer@orbitwork.test" },
    update: {},
    create: {
      name: "Emma Employer",
      email: "employer@orbitwork.test",
      password: passwordHash,
      role: Role.EMPLOYER,
      department: "People Operations",
    },
  });

  const employee1 = await prisma.user.upsert({
    where: { email: "jordan@orbitwork.test" },
    update: {},
    create: {
      name: "Jordan Lee",
      email: "jordan@orbitwork.test",
      password: passwordHash,
      role: Role.EMPLOYEE,
      department: "Engineering",
    },
  });

  const employee2 = await prisma.user.upsert({
    where: { email: "taylor@orbitwork.test" },
    update: {},
    create: {
      name: "Taylor Chen",
      email: "taylor@orbitwork.test",
      password: passwordHash,
      role: Role.EMPLOYEE,
      department: "Design",
    },
  });

  const task1 = await prisma.task.create({
    data: {
      title: "Onboard new backend engineer",
      description: "Set up accounts, access, and first 2-week onboarding plan.",
      priority: TaskPriority.HIGH,
      status: TaskStatus.IN_PROGRESS,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      createdBy: { connect: { id: employer.id } },
      assignedTo: { connect: [{ id: employee1.id }] },
    },
  });

  await prisma.task.create({
    data: {
      title: "Refresh hiring page",
      description: "Update careers page visuals and copy.",
      priority: TaskPriority.MEDIUM,
      status: TaskStatus.PENDING,
      dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
      createdBy: { connect: { id: employer.id } },
      assignedTo: { connect: [{ id: employee2.id }] },
    },
  });

  await prisma.todo.createMany({
    data: [
      {
        title: "Review onboarding checklist",
        completed: false,
        userId: employee1.id,
        taskId: task1.id,
      },
      {
        title: "Draft careers page copy",
        completed: false,
        userId: employee2.id,
      },
    ],
  });

  await prisma.event.create({
    data: {
      title: "Company all‑hands",
      date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      scope: EventScope.COMPANY,
      createdBy: { connect: { id: employer.id } },
      participants: {
        connect: [{ id: employer.id }, { id: employee1.id }, { id: employee2.id }],
      },
    },
  });

  console.log("Seed completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

