"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Crown, ArrowRight, Star } from "lucide-react"
import type { User } from "@/lib/types"

interface MembershipStatusProps {
  user: User
}

export function MembershipStatus({ user }: MembershipStatusProps) {
  const membership = user.membership

  if (!membership) {
    return (
      <Card className="glass-card border-primary/20">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-primary" />
            <CardTitle className="text-lg">Membership Status</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-muted/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Crown className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No Membership</h3>
            <p className="text-sm text-muted-foreground mb-4">Upgrade to a VIP membership to start earning</p>
            <Button className="gap-2">
              <Star className="w-4 h-4" />
              Upgrade Now
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="glass-card border-primary/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-primary" />
            <CardTitle className="text-lg">Membership Status</CardTitle>
          </div>
          <Badge variant="secondary" style={{ backgroundColor: membership.color + "20", color: membership.color }}>
            {membership.code}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Level</span>
            <span className="font-medium">{membership.name}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Daily Income</span>
            <span className="font-medium text-secondary">{membership.dailyIncome} ETB</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tasks per Day</span>
            <span className="font-medium">{membership.tasksPerDay}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Commission per Task</span>
            <span className="font-medium text-primary">{membership.commissionPerTask} ETB</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Today's Progress</span>
            <span className="font-medium">0 / {membership.tasksPerDay}</span>
          </div>
          <Progress value={0} className="h-2" />
        </div>

        <Button variant="outline" className="w-full gap-2 bg-transparent">
          <ArrowRight className="w-4 h-4" />
          Upgrade Membership
        </Button>
      </CardContent>
    </Card>
  )
}
