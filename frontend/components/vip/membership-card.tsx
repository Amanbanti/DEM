"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Crown, Star, Zap, Target, Calendar, TrendingUp } from "lucide-react"
import type { Membership, User } from "@/lib/types"

interface MembershipCardProps {
  membership: Membership
  user: User | null
  onUpgrade: (membershipId: string) => void
  isUpgrading: boolean
}

export function MembershipCard({ membership, user, onUpgrade, isUpgrading }: MembershipCardProps) {
  const isCurrentMembership = user?.membershipId === membership.id
  const canAfford = user ? user.wallet >= membership.deposit : false
  const isIntern = membership.code === "Intern"

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "ETB",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getGradientClass = (code: string) => {
    const gradients: Record<string, string> = {
      Intern: "from-emerald-500/20 to-green-600/20",
      P1: "from-amber-500/20 to-yellow-600/20",
      P2: "from-blue-500/20 to-cyan-600/20",
      P3: "from-purple-500/20 to-violet-600/20",
      P4: "from-pink-500/20 to-rose-600/20",
      P5: "from-cyan-500/20 to-teal-600/20",
      P6: "from-lime-500/20 to-green-600/20",
      P7: "from-orange-500/20 to-red-600/20",
      P8: "from-red-500/20 to-pink-600/20",
      P9: "from-violet-500/20 to-purple-600/20",
    }
    return gradients[code] || "from-gray-500/20 to-gray-600/20"
  }

  return (
    <Card
      className={`relative overflow-hidden transition-all duration-300 hover:scale-105 ${
        isCurrentMembership
          ? "ring-2 ring-primary shadow-lg shadow-primary/20"
          : "glass-card hover:shadow-lg hover:shadow-primary/10"
      }`}
    >
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${getGradientClass(membership.code)} opacity-50`} />

      {/* Current Membership Badge */}
      {isCurrentMembership && (
        <div className="absolute top-4 right-4 z-10">
          <Badge className="bg-primary text-primary-foreground">Current</Badge>
        </div>
      )}

      <CardHeader className="relative z-10 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: membership.color + "20" }}
            >
              {isIntern ? (
                <Star className="w-6 h-6" style={{ color: membership.color }} />
              ) : (
                <Crown className="w-6 h-6" style={{ color: membership.color }} />
              )}
            </div>
            <div>
              <h3 className="text-xl font-bold">{membership.code}</h3>
              <p className="text-sm text-muted-foreground">{membership.name}</p>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative z-10 space-y-4">
        {/* Deposit Amount */}
        <div className="text-center py-4 bg-background/20 rounded-lg">
          <div className="text-2xl font-bold text-primary">
            {isIntern ? "FREE" : formatCurrency(membership.deposit)}
          </div>
          <div className="text-xs text-muted-foreground">{isIntern ? "No deposit required" : "Initial deposit"}</div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-secondary" />
            <div>
              <div className="font-medium">{formatCurrency(membership.dailyIncome)}</div>
              <div className="text-xs text-muted-foreground">Daily Income</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-blue-400" />
            <div>
              <div className="font-medium">{membership.tasksPerDay}</div>
              <div className="text-xs text-muted-foreground">Tasks/Day</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            <div>
              <div className="font-medium">{formatCurrency(membership.commissionPerTask)}</div>
              <div className="text-xs text-muted-foreground">Per Task</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-purple-400" />
            <div>
              <div className="font-medium">{membership.recoveryCycle} days</div>
              <div className="text-xs text-muted-foreground">Recovery</div>
            </div>
          </div>
        </div>

        {/* Annual Income */}
        <div className="text-center py-2 border-t border-border/50">
          <div className="text-lg font-semibold text-secondary">{formatCurrency(membership.annualIncome)} / year</div>
          <div className="text-xs text-muted-foreground">Potential annual income</div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          {isCurrentMembership ? (
            <Button disabled className="w-full">
              Current Membership
            </Button>
          ) : isIntern ? (
            <Button
              onClick={() => onUpgrade(membership.id)}
              disabled={isUpgrading}
              className="w-full bg-secondary hover:bg-secondary/90"
            >
              {isUpgrading ? "Joining..." : "Join Free"}
            </Button>
          ) : (
            <Button
              onClick={() => onUpgrade(membership.id)}
              disabled={!canAfford || isUpgrading}
              className="w-full"
              variant={canAfford ? "default" : "outline"}
            >
              {isUpgrading ? "Upgrading..." : canAfford ? "Upgrade Now" : "Insufficient Balance"}
            </Button>
          )}
        </div>

        {/* Balance Warning */}
        {!isIntern && !canAfford && !isCurrentMembership && (
          <div className="text-xs text-destructive text-center">
            Need {formatCurrency(membership.deposit - (user?.wallet || 0))} more
          </div>
        )}
      </CardContent>
    </Card>
  )
}
