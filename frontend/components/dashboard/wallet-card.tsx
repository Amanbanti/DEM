"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Wallet, ArrowUpRight, ArrowDownLeft, Eye, EyeOff, TrendingUp, Sparkles } from "lucide-react"
import { useState } from "react"
import type { User } from "@/lib/types"

interface WalletCardProps {
  user: User
}

export function WalletCard({ user }: WalletCardProps) {
  const [showBalance, setShowBalance] = useState(true)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "ETB",
      minimumFractionDigits: 2,
    }).format(amount)
  }

  return (
    <Card className="glass-card border-primary/20 shadow-2xl overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/10 rounded-full blur-2xl"></div>

      <CardHeader className="pb-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center shadow-lg">
              <Wallet className="w-6 h-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-xl elegant-heading">My Wallet</CardTitle>
              <p className="text-sm text-muted-foreground premium-text">Premium Account</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowBalance(!showBalance)}
            className="text-muted-foreground hover:text-foreground hover:bg-white/10 rounded-xl"
          >
            {showBalance ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 relative z-10">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground premium-text">Main Balance</span>
            {user.membership && (
              <Badge variant="secondary" className="text-xs bg-primary/20 text-primary border-primary/30 shadow-sm">
                <Sparkles className="w-3 h-3 mr-1" />
                {user.membership.code}
              </Badge>
            )}
          </div>
          <div className="text-4xl font-light text-primary elegant-heading">
            {showBalance ? formatCurrency(user.wallet) : "••••••"}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2 p-4 rounded-xl bg-secondary/10 border border-secondary/20">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-secondary" />
              <div className="text-xs text-muted-foreground premium-text">Today's Earnings</div>
            </div>
            <div className="text-xl font-semibold text-secondary">{showBalance ? formatCurrency(0) : "••••"}</div>
          </div>
          <div className="space-y-2 p-4 rounded-xl bg-accent/10 border border-accent/20">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent" />
              <div className="text-xs text-muted-foreground premium-text">This Month</div>
            </div>
            <div className="text-xl font-semibold text-accent">{showBalance ? formatCurrency(0) : "••••"}</div>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button size="lg" className="flex-1 gap-2 h-12 bg-primary hover:bg-primary/90 shadow-lg">
            <ArrowDownLeft className="w-5 h-5" />
            Recharge
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="flex-1 gap-2 h-12 bg-white/5 border-primary/30 hover:bg-white/10"
          >
            <ArrowUpRight className="w-5 h-5" />
            Withdraw
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
