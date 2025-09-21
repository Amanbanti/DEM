"use client"

import { useAuth } from "@/hooks/use-auth"
import { Navigation } from "@/components/dashboard/navigation"
import { WithdrawalForm } from "@/components/payments/withdrawal-form"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export default function WithdrawPage() {
  const { user, refreshUser } = useAuth()
  const router = useRouter()

  const handleSuccess = () => {
    refreshUser()
    router.push("/dashboard")
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Please log in to withdraw funds</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="p-4 space-y-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Withdraw Funds</h1>
            <p className="text-muted-foreground">Transfer money to your account</p>
          </div>
        </div>

        <WithdrawalForm user={user} onSuccess={handleSuccess} />
      </div>
    </div>
  )
}
