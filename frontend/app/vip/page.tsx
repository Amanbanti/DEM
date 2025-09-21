"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Navigation } from "@/components/dashboard/navigation"
import { MembershipCard } from "@/components/vip/membership-card"
import { MembershipComparison } from "@/components/vip/membership-comparison"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Crown, Info, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import type { Membership } from "@/lib/types"

export default function VipPage() {
  const { user, refreshUser } = useAuth()
  const router = useRouter()
  const [memberships, setMemberships] = useState<Membership[]>([])
  const [loading, setLoading] = useState(true)
  const [upgrading, setUpgrading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  useEffect(() => {
    fetchMemberships()
  }, [])

  const fetchMemberships = async () => {
    try {
      const response = await fetch("/api/memberships")
      const data = await response.json()

      if (data.success) {
        setMemberships(data.data.memberships)
      } else {
        setError("Failed to load memberships")
      }
    } catch (err) {
      setError("Network error")
    } finally {
      setLoading(false)
    }
  }

  const handleUpgrade = async (membershipId: string) => {
    setUpgrading(true)
    setError("")
    setSuccess("")

    try {
      const response = await fetch("/api/memberships/upgrade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ membershipId }),
      })

      const data = await response.json()

      if (data.success) {
        setSuccess(data.message)
        await refreshUser()
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError("Network error")
    } finally {
      setUpgrading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <Crown className="w-8 h-8 text-primary mx-auto mb-2 animate-pulse" />
            <p className="text-muted-foreground">Loading memberships...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="p-4 space-y-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Crown className="w-6 h-6 text-primary" />
              VIP Memberships
            </h1>
            <p className="text-muted-foreground">Choose your membership level and start earning</p>
          </div>
        </div>

        {/* Alerts */}
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="bg-secondary/10 border-secondary/20">
            <AlertDescription className="text-secondary">{success}</AlertDescription>
          </Alert>
        )}

        {/* Info Alert */}
        <Alert className="bg-primary/10 border-primary/20">
          <Info className="h-4 w-4 text-primary" />
          <AlertDescription className="text-primary">
            <strong>Demo Mode:</strong> All payments are simulated. No real money will be processed.
          </AlertDescription>
        </Alert>

        {/* Current Balance */}
        {user && (
          <div className="text-center p-4 bg-background/20 rounded-lg">
            <p className="text-sm text-muted-foreground">Your Current Balance</p>
            <p className="text-2xl font-bold text-primary">
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "ETB",
                minimumFractionDigits: 0,
              }).format(user.wallet)}
            </p>
          </div>
        )}

        {/* Membership Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {memberships.map((membership) => (
            <MembershipCard
              key={membership.id}
              membership={membership}
              user={user}
              onUpgrade={handleUpgrade}
              isUpgrading={upgrading}
            />
          ))}
        </div>

        {/* Comparison Table */}
        <MembershipComparison memberships={memberships} />

        {/* Benefits Info */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Membership Benefits</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Daily passive income based on your level</li>
              <li>• Complete tasks to earn additional commissions</li>
              <li>• Refer friends and earn bonus rewards</li>
              <li>• Access to exclusive VIP features</li>
              <li>• Priority customer support</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">How It Works</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Choose your membership level</li>
              <li>• Make the required deposit</li>
              <li>• Start earning daily income immediately</li>
              <li>• Complete tasks for extra commissions</li>
              <li>• Withdraw your earnings anytime</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
