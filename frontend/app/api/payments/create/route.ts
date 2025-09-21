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

    const { amount, provider } = await request.json()

    if (!amount || amount <= 0) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Invalid amount" }, { status: 400 })
    }

    if (!["telebirr", "cbebirr"].includes(provider)) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Invalid payment provider" }, { status: 400 })
    }

    // Create payment transaction
    const transaction = await prisma.transaction.create({
      data: {
        userId: user.id,
        type: "RECHARGE",
        amount,
        provider,
        status: "PENDING",
        description: `Recharge via ${provider}`,
      },
    })

    // In demo mode, simulate payment URL
    const paymentUrl = `/payments/${transaction.id}/simulate`

    return NextResponse.json<ApiResponse>({
      success: true,
      data: {
        paymentId: transaction.id,
        paymentUrl,
        provider,
        amount,
      },
      message: "Payment created successfully",
    })
  } catch (error) {
    console.error("Create payment error:", error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: "Failed to create payment",
      },
      { status: 500 },
    )
  }
}
