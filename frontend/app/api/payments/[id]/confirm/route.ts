import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import type { ApiResponse } from "@/lib/types"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const paymentId = params.id
    const { success: paymentSuccess } = await request.json()

    const transaction = await prisma.transaction.findUnique({
      where: { id: paymentId },
      include: { user: true },
    })

    if (!transaction) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Payment not found" }, { status: 404 })
    }

    if (transaction.status !== "PENDING") {
      return NextResponse.json<ApiResponse>({ success: false, error: "Payment already processed" }, { status: 400 })
    }

    const newStatus = paymentSuccess ? "SUCCESS" : "FAILED"

    // Update transaction status
    const updatedTransaction = await prisma.transaction.update({
      where: { id: paymentId },
      data: { status: newStatus },
    })

    // If payment successful, update user wallet
    if (paymentSuccess) {
      await prisma.user.update({
        where: { id: transaction.userId },
        data: {
          wallet: transaction.user.wallet + transaction.amount,
        },
      })
    }

    return NextResponse.json<ApiResponse>({
      success: true,
      data: { transaction: updatedTransaction },
      message: paymentSuccess ? "Payment confirmed successfully" : "Payment failed",
    })
  } catch (error) {
    console.error("Confirm payment error:", error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: "Failed to confirm payment",
      },
      { status: 500 },
    )
  }
}
