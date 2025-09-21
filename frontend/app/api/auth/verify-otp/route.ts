import { type NextRequest, NextResponse } from "next/server"
import { verifyOTP, generateJWT } from "@/lib/auth"
import { prisma } from "@/lib/prisma" // Declare the prisma variable
import type { ApiResponse } from "@/lib/types"

export async function POST(request: NextRequest) {
  try {
    const { phone, otp, name } = await request.json()

    if (!phone || !otp) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: "Phone and OTP are required",
        },
        { status: 400 },
      )
    }

    const user = await verifyOTP(phone, otp)
    if (!user) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: "Invalid or expired OTP",
        },
        { status: 400 },
      )
    }

    // Update user name if provided during registration
    if (name && user.name.startsWith("User ")) {
      await prisma.user.update({
        where: { id: user.id },
        data: { name },
      })
      user.name = name
    }

    const token = generateJWT({
      userId: user.id,
      phone: user.phone,
      role: user.role,
    })

    const response = NextResponse.json<ApiResponse>({
      success: true,
      data: { user, token },
      message: "Login successful",
    })

    // Set HTTP-only cookie
    response.cookies.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    })

    return response
  } catch (error) {
    console.error("Verify OTP error:", error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: "Failed to verify OTP",
      },
      { status: 500 },
    )
  }
}
