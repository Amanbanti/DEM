import { type NextRequest, NextResponse } from "next/server"
import { verifyJWT } from "./auth"

export async function authMiddleware(request: NextRequest) {
  const token = request.cookies.get("auth-token")?.value || request.headers.get("authorization")?.replace("Bearer ", "")

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const payload = verifyJWT(token)
  if (!payload) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 })
  }

  // Add user info to request headers for API routes
  const response = NextResponse.next()
  response.headers.set("x-user-id", payload.userId)
  response.headers.set("x-user-role", payload.role)

  return response
}

export async function adminMiddleware(request: NextRequest) {
  const authResponse = await authMiddleware(request)
  if (authResponse.status !== 200) return authResponse

  const role = authResponse.headers.get("x-user-role")
  if (role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 })
  }

  return authResponse
}
