import { redirect } from "next/navigation"
import { cookies } from "next/headers"
import { getUserFromToken } from "@/lib/auth"
import { Navigation } from "@/components/dashboard/navigation"
import { WalletCard } from "@/components/dashboard/wallet-card"
import { StatsGrid } from "@/components/dashboard/stats-grid"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { MembershipStatus } from "@/components/dashboard/membership-status"
import { RecentActivity } from "@/components/dashboard/recent-activity"

export default async function DashboardPage() {
  const cookieStore = await cookies()
  const token = cookieStore.get("auth-token")?.value

  if (!token) {
    redirect("/auth")
  }

  const user = await getUserFromToken(token)
  if (!user) {
    redirect("/auth")
  }

  return (
    <div className="min-h-screen bg-background premium-bg">
      <div className="dashboard-bg"></div>

      <Navigation />

      <div className="relative z-10 p-6 space-y-8 max-w-6xl mx-auto">
        <div className="text-center py-12 fade-in">
          <h1 className="text-5xl font-light mb-4 elegant-heading">Welcome back, {user.name}</h1>
          <p className="text-xl text-muted-foreground premium-text">
            {user.membership ? `${user.membership.name} Member` : "Ready to start your VIP journey?"}
          </p>
          <div className="w-24 h-1 bg-primary mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="slide-up">
          <WalletCard user={user} />
        </div>

        <div className="slide-up" style={{ animationDelay: "0.1s" }}>
          <StatsGrid user={user} />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 slide-up" style={{ animationDelay: "0.2s" }}>
          <div className="space-y-8">
            <QuickActions />
            <MembershipStatus user={user} />
          </div>
          <div className="space-y-8">
            <RecentActivity />
          </div>
        </div>
      </div>
    </div>
  )
}
