"use client"

import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Users, Gift, Target } from "lucide-react"
import type { User } from "@/lib/types"

interface StatsGridProps {
  user: User
}

export function StatsGrid({ user }: StatsGridProps) {
  const stats = [
    {
      title: "Total Revenue",
      value: "16 ETB",
      icon: TrendingUp,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Referrals",
      value: "0",
      icon: Users,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
    {
      title: "Tasks Completed",
      value: "0",
      icon: Target,
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
    },
    {
      title: "Bonuses",
      value: "0 ETB",
      icon: Gift,
      color: "text-purple-400",
      bgColor: "bg-purple-400/10",
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card key={index} className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${stat.bgColor}`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">{stat.title}</p>
                <p className="text-lg font-semibold">{stat.value}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
