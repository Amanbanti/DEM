import { NextResponse } from "next/server"
import type { ApiResponse } from "@/lib/types"

export async function POST() {
  const response = NextResponse.json<ApiResponse>({
    success: true,
    message: "Logged out successfully",
  })

  response.cookies.delete("auth-token")
  return response
}
