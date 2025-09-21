import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getUserFromToken } from "@/lib/auth"
import type { ApiResponse } from "@/lib/types"

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get("auth-token")?.value
    if (!token) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const user = await getUserFromToken(token)
    if (!user || user.role !== "admin") {
      return NextResponse.json<ApiResponse>({ success: false, error: "Admin access required" }, { status: 403 })
    }

    // Get all users with memberships
    const users = await prisma.user.findMany({
      where: {
        membershipId: { not: null },
        isActive: true,
      },
      include: {
        membership: true,
      },
    })

    let processedUsers = 0
    let totalEarnings = 0

    // Process daily income for each user
    for (const user of users) {
      if (!user.membership) continue

      const dailyIncome = user.membership.dailyIncome

      // Update user wallet
      await prisma.user.update({
        where: { id: user.id },
        data: {
          wallet: user.wallet + dailyIncome,
        },
      })

      // Create transaction record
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

    return NextResponse.json<ApiResponse>({
      success: true,
      data: {
        processedUsers,
        totalEarnings,
      },
      message: `Daily run completed! Processed ${processedUsers} users with total earnings of ${totalEarnings} ETB`,
    })
  } catch (error) {
    console.error("Daily run error:", error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: "Failed to run daily simulation",
      },
      { status: 500 },
    )
  }
}
