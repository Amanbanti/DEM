"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowDownLeft, Play, Gift, Trophy, Sparkles, Star } from "lucide-react"

const generateRandomWinner = () => {
  const names = ["Ahmed", "Fatima", "Mohammed", "Aisha", "Ibrahim", "Zara", "Omar", "Hanan", "Yusuf", "Maryam"]
  const locations = ["Addis Ababa", "Dire Dawa", "Bahir Dar", "Hawassa", "Mekelle", "Jimma", "Adama", "Gondar"]
  const randomName = names[Math.floor(Math.random() * names.length)]
  const randomLocation = locations[Math.floor(Math.random() * locations.length)]

  return {
    id: Date.now(),
    type: "WINNER",
    title: "🎉 Congratulations!",
    description: `${randomName} from ${randomLocation} won 499 ETB!`,
    amount: "+499 ETB",
    time: "Just now",
    icon: Trophy,
    color: "text-yellow-400",
    isWinner: true,
  }
}

const staticActivities = [
  {
    id: 1,
    type: "EARNING",
    title: "Task Completed",
    description: "Video task #1234",
    amount: "+16 ETB",
    time: "2 hours ago",
    icon: Play,
    color: "text-secondary",
    isWinner: false,
  },
  {
    id: 2,
    type: "RECHARGE",
    title: "Wallet Recharge",
    description: "Via Telebirr",
    amount: "+2400 ETB",
    time: "1 day ago",
    icon: ArrowDownLeft,
    color: "text-primary",
    isWinner: false,
  },
  {
    id: 3,
    type: "COMMISSION",
    title: "Referral Bonus",
    description: "From user ****2345",
    amount: "+50 ETB",
    time: "2 days ago",
    icon: Gift,
    color: "text-purple-400",
    isWinner: false,
  },
]

export function RecentActivity() {
  const [activities, setActivities] = useState(staticActivities)

  useEffect(() => {
    const interval = setInterval(() => {
      const newWinner = generateRandomWinner()
      setActivities((prev) => [newWinner, ...prev.slice(0, 4)])
    }, 5000) // Show new winner every 5 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <Card className="glass-card shadow-xl border-2 border-primary/20">
      <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-t-lg">
        <CardTitle className="text-lg flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          Recent Activity
          <Star className="w-4 h-4 text-yellow-400 animate-pulse" />
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <div className="space-y-3">
          {activities.map((activity, index) => (
            <div
              key={activity.id}
              className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
                activity.isWinner
                  ? "bg-gradient-to-r from-yellow-400/20 to-orange-400/20 border border-yellow-400/30 pulse-glow slide-in-right"
                  : "bg-background/20 hover:bg-background/30"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  activity.isWinner ? "bg-gradient-to-r from-yellow-400 to-orange-400 shadow-lg" : "bg-background/50"
                }`}
              >
                <activity.icon className={`w-5 h-5 ${activity.isWinner ? "text-white" : activity.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p
                    className={`text-sm font-medium truncate ${
                      activity.isWinner ? "text-yellow-600 dark:text-yellow-400" : ""
                    }`}
                  >
                    {activity.title}
                  </p>
                  <Badge
                    variant={activity.isWinner ? "default" : "outline"}
                    className={`text-xs ${activity.isWinner ? "bg-yellow-400 text-black border-yellow-500" : ""}`}
                  >
                    {activity.type}
                  </Badge>
                </div>
                <p
                  className={`text-xs truncate ${
                    activity.isWinner ? "text-yellow-600 dark:text-yellow-300" : "text-muted-foreground"
                  }`}
                >
                  {activity.description}
                </p>
              </div>
              <div className="text-right">
                <p
                  className={`text-sm font-semibold ${
                    activity.isWinner ? "text-yellow-600 dark:text-yellow-400" : activity.color
                  }`}
                >
                  {activity.amount}
                </p>
                <p
                  className={`text-xs ${
                    activity.isWinner ? "text-yellow-600 dark:text-yellow-300" : "text-muted-foreground"
                  }`}
                >
                  {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
