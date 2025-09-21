"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Navigation } from "@/components/dashboard/navigation"
import { TaskCard } from "@/components/tasks/task-card"
import { TaskStats } from "@/components/tasks/task-stats"
import { TaskProgress } from "@/components/tasks/task-progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Briefcase, ArrowLeft, Info } from "lucide-react"
import { useRouter } from "next/navigation"
import type { Task } from "@/lib/types"

interface TaskData {
  tasks: Task[]
  completedToday: number
  maxTasks: number
  canCompleteMore: boolean
}

export default function TasksPage() {
  const { user, refreshUser } = useAuth()
  const router = useRouter()
  const [taskData, setTaskData] = useState<TaskData>({
    tasks: [],
    completedToday: 0,
    maxTasks: 5,
    canCompleteMore: true,
  })
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [completing, setCompleting] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  useEffect(() => {
    if (user) {
      fetchTasks()
    }
  }, [user])

  const fetchTasks = async () => {
    try {
      const response = await fetch("/api/tasks")
      const data = await response.json()

      if (data.success) {
        setTaskData(data.data)
      } else {
        setError("Failed to load tasks")
      }
    } catch (err) {
      setError("Network error")
    } finally {
      setLoading(false)
    }
  }

  const handleGenerateTask = async () => {
    setGenerating(true)
    setError("")
    setSuccess("")

    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
      })

      const data = await response.json()

      if (data.success) {
        setSuccess(data.message)
        await fetchTasks()
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError("Network error")
    } finally {
      setGenerating(false)
    }
  }

  const handleCompleteTask = async (taskId: string) => {
    setCompleting(true)
    setError("")
    setSuccess("")

    try {
      const response = await fetch(`/api/tasks/${taskId}/complete`, {
        method: "POST",
      })

      const data = await response.json()

      if (data.success) {
        setSuccess(data.message)
        await fetchTasks()
        await refreshUser()
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError("Network error")
    } finally {
      setCompleting(false)
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Please log in to view tasks</p>
        </div>
      </div>
    )
  }

  if (!user.membership) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="p-4 max-w-4xl mx-auto">
          <Alert className="bg-primary/10 border-primary/20">
            <Info className="h-4 w-4 text-primary" />
            <AlertDescription className="text-primary">
              You need a VIP membership to access tasks.{" "}
              <Button variant="link" className="p-0 h-auto text-primary underline" onClick={() => router.push("/vip")}>
                Upgrade now
              </Button>
            </AlertDescription>
          </Alert>
        </div>
      </div>
    )
  }

  const totalEarnings = taskData.tasks.filter((task) => task.completed).reduce((sum, task) => sum + task.amount, 0)

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <Briefcase className="w-8 h-8 text-primary mx-auto mb-2 animate-pulse" />
            <p className="text-muted-foreground">Loading tasks...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="p-4 space-y-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-primary" />
              Task Hall
            </h1>
            <p className="text-muted-foreground">Complete tasks to earn commissions</p>
          </div>
        </div>

        {/* Alerts */}
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="bg-secondary/10 border-secondary/20">
            <AlertDescription className="text-secondary">{success}</AlertDescription>
          </Alert>
        )}

        {/* Stats */}
        <TaskStats
          completedToday={taskData.completedToday}
          maxTasks={taskData.maxTasks}
          totalEarnings={totalEarnings}
        />

        {/* Progress and Generate */}
        <TaskProgress
          completedToday={taskData.completedToday}
          maxTasks={taskData.maxTasks}
          canCompleteMore={taskData.canCompleteMore}
          onGenerateTask={handleGenerateTask}
          isGenerating={generating}
        />

        {/* Tasks Grid */}
        {taskData.tasks.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {taskData.tasks.map((task) => (
              <TaskCard key={task.id} task={task} onComplete={handleCompleteTask} isCompleting={completing} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Briefcase className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Tasks Yet</h3>
            <p className="text-muted-foreground mb-4">Generate your first task to start earning</p>
            <Button onClick={handleGenerateTask} disabled={generating}>
              {generating ? "Generating..." : "Get Your First Task"}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
