import { type NextRequest, NextResponse } from "next/server"
import { generateOTP } from "@/lib/auth"
import type { ApiResponse } from "@/lib/types"

export async function POST(request: NextRequest) {
  try {
    const { phone } = await request.json()

    if (!phone || !/^\+?[\d\s-()]+$/.test(phone)) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: "Valid phone number is required",
        },
        { status: 400 },
      )
    }

    const otp = await generateOTP(phone)

    // In demo mode, return the OTP in the response
    if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") {
      return NextResponse.json<ApiResponse>({
        success: true,
        data: { otp },
        message: "OTP sent successfully (Demo Mode)",
      })
    }

    return NextResponse.json<ApiResponse>({
      success: true,
      message: "OTP sent successfully",
    })
  } catch (error) {
    console.error("Send OTP error:", error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: "Failed to send OTP",
      },
      { status: 500 },
    )
  }
}
