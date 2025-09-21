"use client"

import { useAuth } from "@/hooks/use-auth"
import { Navigation } from "@/components/dashboard/navigation"
import { RechargeForm } from "@/components/payments/recharge-form"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export default function RechargePage() {
  const { user, refreshUser } = useAuth()
  const router = useRouter()

  const handleSuccess = () => {
    refreshUser()
    router.push("/dashboard")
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
            <h1 className="text-2xl font-bold">Recharge Wallet</h1>
            <p className="text-muted-foreground">Add funds to your account</p>
          </div>
        </div>

        <RechargeForm onSuccess={handleSuccess} />
      </div>
    </div>
  )
}
