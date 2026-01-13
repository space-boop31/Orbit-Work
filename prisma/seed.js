const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Hash password for all users
  const hashedPassword = await bcrypt.hash("password123", 10);

  // Create employer
  const employer = await prisma.user.upsert({
    where: { email: "employer@orbitwork.test" },
    update: {},
    create: {
      name: "Alex Rivera",
      email: "employer@orbitwork.test",
      password: hashedPassword,
      role: "EMPLOYER",
      department: "People Operations",
    },
  });

  console.log("✅ Created employer:", employer.email);

  // Create employees
  const employee1 = await prisma.user.upsert({
    where: { email: "jordan@orbitwork.test" },
    update: {},
    create: {
      name: "Jordan Lee",
      email: "jordan@orbitwork.test",
      password: hashedPassword,
      role: "EMPLOYEE",
      department: "Engineering",
    },
  });

  const employee2 = await prisma.user.upsert({
    where: { email: "taylor@orbitwork.test" },
    update: {},
    create: {
      name: "Taylor Chen",
      email: "taylor@orbitwork.test",
      password: hashedPassword,
      role: "EMPLOYEE",
      department: "Design",
    },
  });

  const employee3 = await prisma.user.upsert({
    where: { email: "morgan@orbitwork.test" },
    update: {},
    create: {
      name: "Morgan Patel",
      email: "morgan@orbitwork.test",
      password: hashedPassword,
      role: "EMPLOYEE",
      department: "Customer Success",
    },
  });

  console.log("✅ Created employees");

  // Create tasks
  const task1 = await prisma.task.create({
    data: {
      title: "Onboard new backend engineer",
      description: "Set up accounts, access, and first 2-week onboarding plan.",
      priority: "HIGH",
      status: "IN_PROGRESS",
      dueDate: new Date("2026-01-20"),
      createdById: employer.id,
      assignedTo: {
        connect: [{ id: employee1.id }],
      },
    },
  });

  const task2 = await prisma.task.create({
    data: {
      title: "Quarterly review forms",
      description: "Prepare templates and share with managers.",
      priority: "MEDIUM",
      status: "PENDING",
      dueDate: new Date("2026-01-25"),
      createdById: employer.id,
      assignedTo: {
        connect: [{ id: employer.id }],
      },
    },
  });

  const task3 = await prisma.task.create({
    data: {
      title: "Design hiring page refresh",
      description: "Update careers page visuals and copy.",
      priority: "LOW",
      status: "COMPLETED",
      dueDate: new Date("2026-01-10"),
      createdById: employer.id,
      assignedTo: {
        connect: [{ id: employee2.id }],
      },
    },
  });

  const task4 = await prisma.task.create({
    data: {
      title: "Customer Q1 training sessions",
      description: "Plan customer webinars with success team.",
      priority: "HIGH",
      status: "IN_PROGRESS",
      dueDate: new Date("2026-01-30"),
      createdById: employer.id,
      assignedTo: {
        connect: [{ id: employee3.id }],
      },
    },
  });

  console.log("✅ Created tasks");

  // Create todos
  await prisma.todo.createMany({
    data: [
      {
        title: "Review task requirements",
        completed: true,
        userId: employee1.id,
        taskId: task1.id,
      },
      {
        title: "Sync with design on empty states",
        completed: false,
        userId: employee1.id,
        taskId: task1.id,
      },
      {
        title: "Draft email to managers",
        completed: false,
        userId: employer.id,
        taskId: task2.id,
      },
    ],
  });

  console.log("✅ Created todos");

  // Create events
  await prisma.event.create({
    data: {
      title: "All-hands meeting",
      date: new Date("2026-01-16"),
      scope: "COMPANY",
      createdById: employer.id,
      participants: {
        connect: [
          { id: employer.id },
          { id: employee1.id },
          { id: employee2.id },
          { id: employee3.id },
        ],
      },
    },
  });

  await prisma.event.create({
    data: {
      title: "Engineering sprint planning",
      date: new Date("2026-01-15"),
      scope: "TEAM",
      createdById: employer.id,
      participants: {
        connect: [{ id: employee1.id }],
      },
    },
  });

  await prisma.event.create({
    data: {
      title: "Customer feedback review",
      date: new Date("2026-01-18"),
      scope: "TEAM",
      createdById: employer.id,
      participants: {
        connect: [{ id: employee3.id }],
      },
    },
  });

  console.log("✅ Created events");
  console.log("🎉 Seeding completed!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
