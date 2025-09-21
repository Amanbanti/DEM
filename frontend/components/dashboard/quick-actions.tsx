"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CreditCard, Banknote, Gift, Users, TrendingUp, Briefcase, Calendar, HelpCircle, Building } from "lucide-react"

const actions = [
  { title: "Recharge", icon: CreditCard, color: "text-primary", href: "/recharge" },
  { title: "Withdrawal", icon: Banknote, color: "text-secondary", href: "/withdraw" },
  { title: "Lucky Draw", icon: Gift, color: "text-purple-400", href: "/lucky-draw" },
  { title: "Invite Friends", icon: Users, color: "text-blue-400", href: "/invite" },
  { title: "Wealth Fund", icon: TrendingUp, color: "text-green-400", href: "/wealth" },
  { title: "Job Promotion", icon: Briefcase, color: "text-orange-400", href: "/promotion" },
  { title: "Meeting Review", icon: Calendar, color: "text-pink-400", href: "/meetings" },
  { title: "Help Center", icon: HelpCircle, color: "text-cyan-400", href: "/help" },
  { title: "Company Profile", icon: Building, color: "text-indigo-400", href: "/company" },
]

export function QuickActions() {
  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="text-lg">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-3">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant="ghost"
              className="h-auto p-3 flex flex-col gap-2 hover:bg-primary/5"
              onClick={() => {
                // For demo, just show alert
                alert(`${action.title} feature coming soon!`)
              }}
            >
              <div className={`w-8 h-8 rounded-full bg-background/50 flex items-center justify-center`}>
                <action.icon className={`w-4 h-4 ${action.color}`} />
              </div>
              <span className="text-xs text-center leading-tight">{action.title}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
