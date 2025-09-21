import { type NextRequest, NextResponse } from "next/server"
import { getUserFromToken } from "@/lib/auth"
import type { ApiResponse } from "@/lib/types"

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("auth-token")?.value

    if (!token) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: "Not authenticated",
        },
        { status: 401 },
      )
    }

    const user = await getUserFromToken(token)
    if (!user) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: "Invalid token",
        },
        { status: 401 },
      )
    }

    return NextResponse.json<ApiResponse>({
      success: true,
      data: { user },
    })
  } catch (error) {
    console.error("Get user error:", error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: "Failed to get user",
      },
      { status: 500 },
    )
  }
}
