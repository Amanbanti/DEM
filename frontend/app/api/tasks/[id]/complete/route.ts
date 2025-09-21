import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getUserFromToken } from "@/lib/auth"
import type { ApiResponse } from "@/lib/types"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const token = request.cookies.get("auth-token")?.value
    if (!token) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const user = await getUserFromToken(token)
    if (!user) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Invalid token" }, { status: 401 })
    }

    const taskId = params.id

    // Find the task
    const task = await prisma.task.findUnique({
      where: { id: taskId },
    })

    if (!task) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Task not found" }, { status: 404 })
    }

    if (task.userId !== user.id) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Not your task" }, { status: 403 })
    }

    if (task.completed) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Task already completed" }, { status: 400 })
    }

    // Complete the task and update user wallet
    const [updatedTask, updatedUser] = await prisma.$transaction([
      prisma.task.update({
        where: { id: taskId },
        data: {
          completed: true,
          completedAt: new Date(),
        },
      }),
      prisma.user.update({
        where: { id: user.id },
        data: {
          wallet: user.wallet + task.amount,
        },
      }),
      prisma.transaction.create({
        data: {
          userId: user.id,
          type: "EARNING",
          amount: task.amount,
          status: "SUCCESS",
          description: `Task completed: ${task.title}`,
        },
      }),
    ])

    return NextResponse.json<ApiResponse>({
      success: true,
      data: { task: updatedTask, user: updatedUser },
      message: `Earned ${task.amount} ETB!`,
    })
  } catch (error) {
    console.error("Complete task error:", error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: "Failed to complete task",
      },
      { status: 500 },
    )
  }
}
