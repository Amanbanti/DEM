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

    const { amount, provider, accountNumber } = await request.json()

    if (!amount || amount <= 0) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Invalid amount" }, { status: 400 })
    }

    if (amount > user.wallet) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Insufficient balance" }, { status: 400 })
    }

    if (!["telebirr", "cbebirr"].includes(provider)) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Invalid payment provider" }, { status: 400 })
    }

    // Create withdrawal transaction
    const transaction = await prisma.transaction.create({
      data: {
        userId: user.id,
        type: "WITHDRAWAL",
        amount: -amount, // Negative for withdrawal
        provider,
        status: "PENDING",
        description: `Withdrawal to ${provider} - ${accountNumber}`,
        metadata: JSON.stringify({ accountNumber }),
      },
    })

    // Deduct from user wallet immediately (will be reversed if withdrawal fails)
    await prisma.user.update({
      where: { id: user.id },
      data: {
        wallet: user.wallet - amount,
      },
    })

    return NextResponse.json<ApiResponse>({
      success: true,
      data: { transaction },
      message: "Withdrawal request submitted successfully",
    })
  } catch (error) {
    console.error("Create withdrawal error:", error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: "Failed to create withdrawal",
      },
      { status: 500 },
    )
  }
}
