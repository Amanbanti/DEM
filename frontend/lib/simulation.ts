// frontend/lib/simulation.ts
import { prisma } from "@/lib/prisma"

export async function runDailySimulation() {
  const users = await prisma.user.findMany({
    where: { membershipId: { not: null }, isActive: true },
    include: { membership: true },
  })

  let processedUsers = 0
  let totalEarnings = 0

  for (const user of users) {
    if (!user.membership) continue

    const dailyIncome = user.membership.dailyIncome

    await prisma.user.update({
      where: { id: user.id },
      data: { wallet: user.wallet + dailyIncome },
    })

    await prisma.transaction.create({
      data: {
        userId: user.id,
        type: "EARNING",
        amount: dailyIncome,
        status: "SUCCESS",
        description: `Daily income - ${user.membership.name}`,
      },
    })

    processedUsers++
    totalEarnings += dailyIncome
  }

  return { processedUsers, totalEarnings }
}
