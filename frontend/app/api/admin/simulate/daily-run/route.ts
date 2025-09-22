import { NextRequest, NextResponse } from "next/server"
import { getUserFromToken } from "@/lib/auth"
import { runDailySimulation } from "@/lib/simulation"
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

    const result = await runDailySimulation()

    return NextResponse.json<ApiResponse>({
      success: true,
      data: result,
      message: `Daily run completed! Processed ${result.processedUsers} users with total earnings of ${result.totalEarnings} ETB`,
    })
  } catch (error) {
    console.error("Daily run error:", error)
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to run daily simulation" },
      { status: 500 }
    )
  }
}
