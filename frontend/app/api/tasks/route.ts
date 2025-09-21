import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getUserFromToken } from "@/lib/auth"
import type { ApiResponse } from "@/lib/types"

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("auth-token")?.value
    if (!token) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const user = await getUserFromToken(token)
    if (!user) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Invalid token" }, { status: 401 })
    }

    // Get today's date for filtering
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    // Get user's tasks for today
    const tasks = await prisma.task.findMany({
      where: {
        userId: user.id,
        createdAt: {
          gte: today,
          lt: tomorrow,
        },
      },
      orderBy: { createdAt: "desc" },
    })

    // Get completed tasks count for today
    const completedToday = tasks.filter((task) => task.completed).length
    const maxTasks = user.membership?.tasksPerDay || 5

    return NextResponse.json<ApiResponse>({
      success: true,
      data: {
        tasks,
        completedToday,
        maxTasks,
        canCompleteMore: completedToday < maxTasks,
      },
    })
  } catch (error) {
    console.error("Get tasks error:", error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: "Failed to get tasks",
      },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get("auth-token")?.value
    if (!token) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const user = await getUserFromToken(token)
    if (!user || !user.membership) {
      return NextResponse.json<ApiResponse>({ success: false, error: "Membership required" }, { status: 400 })
    }

    // Check if user has reached daily task limit
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const completedToday = await prisma.task.count({
      where: {
        userId: user.id,
        completed: true,
        createdAt: {
          gte: today,
          lt: tomorrow,
        },
      },
    })

    if (completedToday >= user.membership.tasksPerDay) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: "Daily task limit reached",
        },
        { status: 400 },
      )
    }

    // Generate a new task
    const taskTitles = [
      "Watch Product Demo Video",
      "Review Marketing Content",
      "Complete Survey Task",
      "Watch Training Video",
      "Product Feedback Task",
      "Educational Content Review",
      "Brand Awareness Video",
      "Customer Testimonial Review",
    ]

    const randomTitle = taskTitles[Math.floor(Math.random() * taskTitles.length)]

    const task = await prisma.task.create({
      data: {
        userId: user.id,
        title: randomTitle,
        description: `Complete this ${randomTitle.toLowerCase()} to earn commission`,
        amount: user.membership.commissionPerTask,
        videoUrl: `/placeholder.svg?height=200&width=300&query=business video thumbnail`,
        thumbnailUrl: `/placeholder.svg?height=120&width=200&query=video thumbnail ${Math.floor(Math.random() * 10)}`,
      },
    })

    return NextResponse.json<ApiResponse>({
      success: true,
      data: { task },
      message: "New task generated!",
    })
  } catch (error) {
    console.error("Create task error:", error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: "Failed to create task",
      },
      { status: 500 },
    )
  }
}
