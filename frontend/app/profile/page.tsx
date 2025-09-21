import { redirect } from "next/navigation"
import { cookies } from "next/headers"
import { getUserFromToken } from "@/lib/auth"
import { Navigation } from "@/components/dashboard/navigation"
import { ProfileForm } from "@/components/profile/profile-form"

export default async function ProfilePage() {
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

      <div className="relative z-10 p-6 space-y-8 max-w-2xl mx-auto">
        <div className="text-center py-8 fade-in">
          <h1 className="text-4xl font-light mb-4 elegant-heading">My Profile</h1>
          <p className="text-lg text-muted-foreground premium-text">
            Manage your personal information and profile picture
          </p>
          <div className="w-24 h-1 bg-primary mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="slide-up">
          <ProfileForm user={user} />
        </div>
      </div>
    </div>
  )
}
