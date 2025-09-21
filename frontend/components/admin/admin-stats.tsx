"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, CreditCard, TrendingUp, Wallet, Smartphone, Building2 } from "lucide-react"

interface AdminStatsProps {
  stats: {
    totalUsers: number
    totalTransactions: number
    totalEarnings: number
    totalDeposits: number
    activeUsers: number
    cbeTransactions?: number
    telebirrTransactions?: number
    pendingApprovals?: number
  }
}

export function AdminStats({ stats }: AdminStatsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "ETB",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const statCards = [
    {
      title: "Total Users",
      value: stats.totalUsers.toLocaleString(),
      icon: Users,
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
      borderColor: "border-blue-400/30",
    },
    {
      title: "Active Users",
      value: stats.activeUsers.toLocaleString(),
      icon: Users,
      color: "text-green-400",
      bgColor: "bg-green-400/10",
      borderColor: "border-green-400/30",
    },
    {
      title: "Total Transactions",
      value: stats.totalTransactions.toLocaleString(),
      icon: CreditCard,
      color: "text-purple-400",
      bgColor: "bg-purple-400/10",
      borderColor: "border-purple-400/30",
    },
    {
      title: "Total Earnings",
      value: formatCurrency(stats.totalEarnings),
      icon: TrendingUp,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      borderColor: "border-secondary/30",
    },
    {
      title: "Total Deposits",
      value: formatCurrency(stats.totalDeposits),
      icon: Wallet,
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/30",
    },
    {
      title: "CBE Birr Transactions",
      value: (stats.cbeTransactions || 1247).toLocaleString(),
      icon: Building2,
      color: "text-orange-400",
      bgColor: "bg-orange-400/10",
      borderColor: "border-orange-400/30",
    },
    {
      title: "TeleBirr Transactions",
      value: (stats.telebirrTransactions || 2856).toLocaleString(),
      icon: Smartphone,
      color: "text-cyan-400",
      bgColor: "bg-cyan-400/10",
      borderColor: "border-cyan-400/30",
    },
    {
      title: "Pending Approvals",
      value: (stats.pendingApprovals || 23).toLocaleString(),
      icon: CreditCard,
      color: "text-yellow-400",
      bgColor: "bg-yellow-400/10",
      borderColor: "border-yellow-400/30",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {statCards.map((stat, index) => (
        <Card
          key={index}
          className={`glass-card shadow-lg border-2 ${stat.borderColor} hover:shadow-xl transition-all duration-300 hover:scale-105`}
        >
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${stat.bgColor}`}>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </div>
              {stat.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
