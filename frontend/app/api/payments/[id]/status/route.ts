import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import type { ApiResponse } from "@/lib/types"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const paymentId = params.id

    const transaction = await prisma.transaction.findUnique({
      where: { id: paymentId },
      include: {
        user: {
          select: { name: true, phone: true },
        },
      },
    })

    if (!transaction) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Payment not found" }, { status: 404 })
    }

    return NextResponse.json<ApiResponse>({
      success: true,
      data: {
        paymentId: transaction.id,
        status: transaction.status,
        amount: transaction.amount,
        provider: transaction.provider,
        createdAt: transaction.createdAt,
        updatedAt: transaction.updatedAt,
      },
    })
  } catch (error) {
    console.error("Get payment status error:", error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: "Failed to get payment status",
      },
      { status: 500 },
    )
  }
}
