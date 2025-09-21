const { PrismaClient } = require("@prisma/client")

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Starting database seed...")

  // Seed memberships
  console.log("📊 Seeding memberships...")
  const memberships = [
    {
      id: "intern",
      code: "Intern",
      name: "Intern Level",
      deposit: 0,
      recoveryCycle: 4,
      dailyIncome: 80,
      tasksPerDay: 5,
      commissionPerTask: 16,
      annualIncome: 0,
      color: "#10b981",
    },
    {
      id: "p1",
      code: "P1",
      name: "Professional Level 1",
      deposit: 2400,
      recoveryCycle: 30,
      dailyIncome: 80,
      tasksPerDay: 5,
      commissionPerTask: 16,
      annualIncome: 28800,
      color: "#f59e0b",
    },
    {
      id: "p2",
      code: "P2",
      name: "Professional Level 2",
      deposit: 7200,
      recoveryCycle: 30,
      dailyIncome: 240,
      tasksPerDay: 10,
      commissionPerTask: 24,
      annualIncome: 86400,
      color: "#3b82f6",
    },
    {
      id: "p3",
      code: "P3",
      name: "Professional Level 3",
      deposit: 24000,
      recoveryCycle: 30,
      dailyIncome: 800,
      tasksPerDay: 16,
      commissionPerTask: 50,
      annualIncome: 288000,
      color: "#8b5cf6",
    },
    {
      id: "p4",
      code: "P4",
      name: "Professional Level 4",
      deposit: 48000,
      recoveryCycle: 30,
      dailyIncome: 1600,
      tasksPerDay: 20,
      commissionPerTask: 80,
      annualIncome: 576000,
      color: "#ec4899",
    },
    {
      id: "p5",
      code: "P5",
      name: "Professional Level 5",
      deposit: 96000,
      recoveryCycle: 30,
      dailyIncome: 3200,
      tasksPerDay: 25,
      commissionPerTask: 128,
      annualIncome: 1152000,
      color: "#06b6d4",
    },
    {
      id: "p6",
      code: "P6",
      name: "Professional Level 6",
      deposit: 192000,
      recoveryCycle: 30,
      dailyIncome: 6400,
      tasksPerDay: 30,
      commissionPerTask: 213,
      annualIncome: 2304000,
      color: "#84cc16",
    },
    {
      id: "p7",
      code: "P7",
      name: "Professional Level 7",
      deposit: 384000,
      recoveryCycle: 30,
      dailyIncome: 12800,
      tasksPerDay: 35,
      commissionPerTask: 365,
      annualIncome: 4608000,
      color: "#f97316",
    },
    {
      id: "p8",
      code: "P8",
      name: "Professional Level 8",
      deposit: 768000,
      recoveryCycle: 30,
      dailyIncome: 25600,
      tasksPerDay: 40,
      commissionPerTask: 640,
      annualIncome: 9216000,
      color: "#ef4444",
    },
    {
      id: "p9",
      code: "P9",
      name: "Professional Level 9",
      deposit: 1536000,
      recoveryCycle: 30,
      dailyIncome: 51200,
      tasksPerDay: 50,
      commissionPerTask: 1024,
      annualIncome: 18432000,
      color: "#a855f7",
    },
  ]

  for (const membership of memberships) {
    await prisma.membership.upsert({
      where: { id: membership.id },
      update: membership,
      create: membership,
    })
  }

  // Create admin user
  console.log("👤 Creating admin user...")
  await prisma.user.upsert({
    where: { phone: "+251911000000" },
    update: {},
    create: {
      id: "admin-demo",
      name: "Demo Admin",
      phone: "+251911000000",
      role: "admin",
      wallet: 100000,
      membershipId: "p9",
    },
  })

  // Create demo users
  console.log("👥 Creating demo users...")
  const demoUsers = [
    { id: "user-demo-1", name: "Alice Johnson", phone: "+251911000001", wallet: 15000, membershipId: "p2" },
    { id: "user-demo-2", name: "Bob Smith", phone: "+251911000002", wallet: 50000, membershipId: "p3" },
    { id: "user-demo-3", name: "Carol Davis", phone: "+251911000003", wallet: 2000, membershipId: "p1" },
    { id: "user-demo-4", name: "David Wilson", phone: "+251911000004", wallet: 500, membershipId: "intern" },
    { id: "user-demo-5", name: "Eva Brown", phone: "+251911000005", wallet: 200000, membershipId: "p5" },
  ]

  for (const user of demoUsers) {
    await prisma.user.upsert({
      where: { phone: user.phone },
      update: user,
      create: user,
    })
  }

  // Create announcements
  console.log("📢 Creating announcements...")
  const announcements = [
    {
      id: "ann-1",
      title: "Welcome to VIP Platform!",
      content: "Start your earning journey today with our professional membership system.",
      type: "info",
    },
    {
      id: "ann-2",
      title: "New P9 Level Available",
      content: "Unlock the highest earning potential with our new P9 membership level.",
      type: "success",
    },
    {
      id: "ann-3",
      title: "Demo Mode Active",
      content: "This is a demonstration platform. No real payments are processed.",
      type: "warning",
    },
  ]

  for (const announcement of announcements) {
    await prisma.announcement.upsert({
      where: { id: announcement.id },
      update: announcement,
      create: announcement,
    })
  }

  console.log("✅ Database seeded successfully!")
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
