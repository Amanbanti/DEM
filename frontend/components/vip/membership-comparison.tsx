"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Crown } from "lucide-react"
import type { Membership } from "@/lib/types"

interface MembershipComparisonProps {
  memberships: Membership[]
}

export function MembershipComparison({ memberships }: MembershipComparisonProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "ETB",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Crown className="w-5 h-5 text-primary" />
          Membership Comparison
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-2">Level</th>
                <th className="text-right p-2">Deposit</th>
                <th className="text-right p-2">Daily Income</th>
                <th className="text-right p-2">Tasks/Day</th>
                <th className="text-right p-2">Commission</th>
                <th className="text-right p-2">Annual</th>
              </tr>
            </thead>
            <tbody>
              {memberships.map((membership) => (
                <tr key={membership.id} className="border-b border-border/50 hover:bg-background/20">
                  <td className="p-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" style={{ borderColor: membership.color, color: membership.color }}>
                        {membership.code}
                      </Badge>
                    </div>
                  </td>
                  <td className="text-right p-2 font-medium">
                    {membership.code === "Intern" ? "FREE" : formatCurrency(membership.deposit)}
                  </td>
                  <td className="text-right p-2 text-secondary">{formatCurrency(membership.dailyIncome)}</td>
                  <td className="text-right p-2">{membership.tasksPerDay}</td>
                  <td className="text-right p-2 text-primary">{formatCurrency(membership.commissionPerTask)}</td>
                  <td className="text-right p-2 font-semibold">{formatCurrency(membership.annualIncome)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
