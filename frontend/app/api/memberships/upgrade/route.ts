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
    if (!user) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Invalid token" }, { status: 401 })
    }

    const { membershipId } = await request.json()

    const membership = await prisma.membership.findUnique({
      where: { id: membershipId },
    })

    if (!membership) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Membership not found" }, { status: 404 })
    }

    // Check if user has sufficient balance
    if (user.wallet < membership.deposit) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Insufficient balance" }, { status: 400 })
    }

    // Update user membership and deduct deposit
    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        membershipId: membership.id,
        wallet: user.wallet - membership.deposit,
      },
      include: {
        membership: true,
      },
    })

    // Create transaction record
    await prisma.transaction.create({
      data: {
        userId: user.id,
        type: "RECHARGE",
        amount: -membership.deposit,
        status: "SUCCESS",
        description: `Upgraded to ${membership.name}`,
      },
    })

    return NextResponse.json<ApiResponse>({
      success: true,
      data: { user: updatedUser },
      message: `Successfully upgraded to ${membership.name}!`,
    })
  } catch (error) {
    console.error("Upgrade membership error:", error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: "Failed to upgrade membership",
      },
      { status: 500 },
    )
  }
}
