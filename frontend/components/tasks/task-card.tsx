"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, CheckCircle, Clock, Coins } from "lucide-react"
import { useState } from "react"
import type { Task } from "@/lib/types"

interface TaskCardProps {
  task: Task
  onComplete: (taskId: string) => void
  isCompleting: boolean
}

export function TaskCard({ task, onComplete, isCompleting }: TaskCardProps) {
  const [showVideo, setShowVideo] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "ETB",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const handlePlay = () => {
    setShowVideo(true)
    // Simulate video watching time
    setTimeout(() => {
      if (!task.completed) {
        onComplete(task.id)
      }
    }, 3000) // 3 seconds for demo
  }

  return (
    <Card className="glass-card overflow-hidden hover:shadow-lg transition-all duration-300">
      {/* Video Thumbnail */}
      <div className="relative aspect-video bg-muted/20">
        <img
          src={task.thumbnailUrl || "/placeholder.svg?height=200&width=300"}
          alt={task.title}
          className="w-full h-full object-cover"
        />

        {/* Membership Badge */}
        <div className="absolute top-2 left-2">
          <Badge variant="secondary" className="text-xs bg-background/80 backdrop-blur-sm">
            P2
          </Badge>
        </div>

        {/* Play Button or Status */}
        <div className="absolute inset-0 flex items-center justify-center">
          {task.completed ? (
            <div className="w-16 h-16 bg-secondary/90 rounded-full flex items-center justify-center backdrop-blur-sm">
              <CheckCircle className="w-8 h-8 text-secondary-foreground" />
            </div>
          ) : showVideo ? (
            <div className="w-16 h-16 bg-primary/90 rounded-full flex items-center justify-center backdrop-blur-sm animate-pulse">
              <Clock className="w-8 h-8 text-primary-foreground" />
            </div>
          ) : (
            <Button
              size="lg"
              className="w-16 h-16 rounded-full bg-primary/90 hover:bg-primary backdrop-blur-sm"
              onClick={handlePlay}
              disabled={isCompleting}
            >
              <Play className="w-8 h-8 ml-1" />
            </Button>
          )}
        </div>

        {/* Earnings Badge */}
        <div className="absolute bottom-2 right-2">
          <Badge className="bg-secondary text-secondary-foreground gap-1">
            <Coins className="w-3 h-3" />
            ETB +{task.amount}
          </Badge>
        </div>
      </div>

      {/* Task Info */}
      <CardContent className="p-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-sm line-clamp-2">{task.title}</h3>
          {task.description && <p className="text-xs text-muted-foreground line-clamp-2">{task.description}</p>}

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              <span>{task.completed ? "Completed" : "Available"}</span>
            </div>
            <div className="text-sm font-semibold text-secondary">{formatCurrency(task.amount)}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
