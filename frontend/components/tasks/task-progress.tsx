"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Plus, Target } from "lucide-react"

interface TaskProgressProps {
  completedToday: number
  maxTasks: number
  canCompleteMore: boolean
  onGenerateTask: () => void
  isGenerating: boolean
}

export function TaskProgress({
  completedToday,
  maxTasks,
  canCompleteMore,
  onGenerateTask,
  isGenerating,
}: TaskProgressProps) {
  const progress = (completedToday / maxTasks) * 100

  return (
    <Card className="glass-card border-primary/20">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Daily Progress
          </CardTitle>
          <div className="text-sm text-muted-foreground">
            {completedToday} / {maxTasks}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Progress value={progress} className="h-3" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0 tasks</span>
            <span>{maxTasks} tasks</span>
          </div>
        </div>

        {canCompleteMore ? (
          <Button onClick={onGenerateTask} disabled={isGenerating} className="w-full gap-2">
            <Plus className="w-4 h-4" />
            {isGenerating ? "Generating..." : "Get New Task"}
          </Button>
        ) : (
          <div className="text-center py-4">
            <div className="text-secondary font-semibold mb-1">Daily Limit Reached!</div>
            <div className="text-xs text-muted-foreground">Come back tomorrow for more tasks</div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
