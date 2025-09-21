import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getUserFromToken } from "@/lib/auth"
import type { ApiResponse } from "@/lib/types"

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("auth-token")?.value
    if (!token) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const user = await getUserFromToken(token)
    if (!user || user.role !== "admin") {
      return NextResponse.json<ApiResponse>({ success: false, error: "Admin access required" }, { status: 403 })
    }

    // Get various statistics
    const [
      totalUsers,
      totalTransactions,
      totalEarnings,
      totalDeposits,
      activeUsers,
      membershipDistribution,
      recentTransactions,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.transaction.count(),
      prisma.transaction.aggregate({
        where: { type: "EARNING", status: "SUCCESS" },
        _sum: { amount: true },
      }),
      prisma.transaction.aggregate({
        where: { type: "RECHARGE", status: "SUCCESS" },
        _sum: { amount: true },
      }),
      prisma.user.count({
        where: { isActive: true },
      }),
      prisma.user.groupBy({
        by: ["membershipId"],
        _count: { membershipId: true },
      }).then(async (groups) => {
        const memberships = await prisma.membership.findMany({
          where: { id: { in: groups.map(group => group.membershipId).filter((id): id is string => id !== null) } },
        });
        return groups.map(group => ({
          ...group,
          membership: memberships.find(m => m.id === group.membershipId) || null,
        }));
      }),
      prisma.transaction.findMany({
        take: 10,
        orderBy: { createdAt: "desc" },
        include: {
          user: {
            select: { name: true, phone: true },
          },
        },
      }),
    ])

    return NextResponse.json<ApiResponse>({
      success: true,
      data: {
        totalUsers,
        totalTransactions,
        totalEarnings: totalEarnings._sum.amount || 0,
        totalDeposits: totalDeposits._sum.amount || 0,
        activeUsers,
        membershipDistribution,
        recentTransactions,
      },
    })
  } catch (error) {
    console.error("Get admin stats error:", error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: "Failed to get statistics",
      },
      { status: 500 },
    )
  }
}
