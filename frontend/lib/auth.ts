import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import { prisma } from "./prisma"
import type { User } from "./types"

const JWT_SECRET = process.env.JWT_SECRET || "demo-jwt-secret"

export interface JWTPayload {
  userId: string
  phone: string
  role: string
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export function generateJWT(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" })
}

export function verifyJWT(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload
  } catch {
    return null
  }
}

export async function generateOTP(phone: string): Promise<string> {
  // In demo mode, generate a simple 4-digit OTP
  const otp = Math.floor(1000 + Math.random() * 9000).toString()

  // Store OTP in database with 5-minute expiry
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000)

  // Find or create user for OTP
  let user = await prisma.user.findUnique({ where: { phone } })
  if (!user) {
    user = await prisma.user.create({
      data: {
        phone,
        name: `User ${phone.slice(-4)}`, // Temporary name
      },
    })
  }

  await prisma.otpCode.create({
    data: {
      userId: user.id,
      phone,
      code: otp,
      expiresAt,
    },
  })

  return otp
}

export async function verifyOTP(phone: string, code: string): Promise<User | null> {
  const otpRecord = await prisma.otpCode.findFirst({
    where: {
      phone,
      code,
      used: false,
      expiresAt: { gt: new Date() },
    },
    include: {
      user: {
        include: {
          membership: true,
        },
      },
    },
  })

  if (!otpRecord) {
    return null
  }

  // Mark OTP as used
  await prisma.otpCode.update({
    where: { id: otpRecord.id },
    data: { used: true },
  })

  return otpRecord.user as User
}

export async function getUserFromToken(token: string): Promise<User | null> {
  const payload = verifyJWT(token)
  if (!payload) return null

  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
    include: {
      membership: true,
    },
  })

  return user as User | null
}
