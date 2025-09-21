import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import type { ApiResponse } from "@/lib/types"

export async function GET() {
  try {
    const memberships = await prisma.membership.findMany({
      where: { isActive: true },
      orderBy: { deposit: "asc" },
    })

    return NextResponse.json<ApiResponse>({
      success: true,
      data: { memberships },
    })
  } catch (error) {
    console.error("Get memberships error:", error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: "Failed to get memberships",
      },
      { status: 500 },
    )
  }
}
