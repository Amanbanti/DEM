"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/hooks/use-auth"
import { AdminStats } from "@/components/admin/admin-stats"
import { UsersTable } from "@/components/admin/users-table"
import { TransactionsTable } from "@/components/admin/transactions-table"
import { ThemeToggle } from "@/components/theme-toggle"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Shield, Users, CreditCard, Play, RefreshCw, Search, ArrowLeft, Sparkles } from "lucide-react"
import { useRouter } from "next/navigation"

export default function AdminPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState<any>(null)
  const [users, setUsers] = useState<any[]>([])
  const [transactions, setTransactions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [simulatingDaily, setSimulatingDaily] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    if (user) {
      // if (user.role !== "admin") {
      //   router.push("/dashboard")
      //   return
      // }
      fetchData()
    }
  }, [user, router])

  const fetchData = async () => {
    try {
      const [statsRes, usersRes, transactionsRes] = await Promise.all([
        fetch("/api/admin/stats"),
        fetch("/api/admin/users"),
        fetch("/api/admin/transactions"),
      ])

      const [statsData, usersData, transactionsData] = await Promise.all([
        statsRes.json(),
        usersRes.json(),
        transactionsRes.json(),
      ])

      if (statsData.success) setStats(statsData.data)
      if (usersData.success) setUsers(usersData.data.users)
      if (transactionsData.success) setTransactions(transactionsData.data.transactions)
    } catch (err) {
      setError("Failed to load admin data")
    } finally {
      setLoading(false)
    }
  }

  const handleDailyRun = async () => {
    setSimulatingDaily(true)
    setError("")
    setSuccess("")

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/admin/simulate/daily-run`, {
        method: "POST",
      })
      

      const data = await response.json()

      if (data.success) {
        setSuccess(data.message)
        await fetchData()
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError("Failed to run daily simulation")
    } finally {
      setSimulatingDaily(false)
    }
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
          <p className="text-muted-foreground">Admin access required</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-8 h-8 text-primary mx-auto mb-2 animate-pulse" />
          <p className="text-muted-foreground">Loading admin panel...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background premium-bg">
      <div className="admin-bg"></div>

      <div className="relative z-10 p-6 space-y-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between fade-in">
          <div className="flex items-center gap-6">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/dashboard")}
              className="hover:bg-white/10 rounded-xl"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-5xl font-light flex items-center gap-4 elegant-heading">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center shadow-lg">
                  <Shield className="w-7 h-7 text-primary" />
                </div>
                Admin Panel
              </h1>
              <p className="text-muted-foreground text-lg mt-2 premium-text">System management and monitoring</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Badge
              variant="outline"
              className="bg-primary/10 text-primary border-primary/30 px-4 py-2 text-sm shadow-sm"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Demo Mode
            </Badge>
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

        <div className="slide-up">{stats && <AdminStats stats={stats} />}</div>

        <Card className="glass-card shadow-xl slide-up" style={{ animationDelay: "0.1s" }}>
          <CardHeader>
            <CardTitle className="text-xl elegant-heading">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Button
                onClick={handleDailyRun}
                disabled={simulatingDaily}
                className="gap-2 h-11 px-6 bg-primary hover:bg-primary/90 shadow-lg"
              >
                <Play className="w-5 h-5" />
                {simulatingDaily ? "Running..." : "Run Daily Simulation"}
              </Button>
              <Button
                variant="outline"
                onClick={fetchData}
                className="gap-2 h-11 px-6 bg-white/5 border-primary/30 hover:bg-white/10"
              >
                <RefreshCw className="w-5 h-5" />
                Refresh Data
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="slide-up" style={{ animationDelay: "0.2s" }}>
          <Tabs defaultValue="users" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 h-12 bg-muted/20 backdrop-blur-sm">
              <TabsTrigger
                value="users"
                className="gap-2 h-10 data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
              >
                <Users className="w-5 h-5" />
                Users
              </TabsTrigger>
              <TabsTrigger
                value="transactions"
                className="gap-2 h-10 data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
              >
                <CreditCard className="w-5 h-5" />
                Transactions
              </TabsTrigger>
            </TabsList>

            <TabsContent value="users" className="space-y-6">
              <Card className="glass-card shadow-xl">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl elegant-heading">User Management</CardTitle>
                    <div className="flex items-center gap-3 bg-muted/20 rounded-xl p-2">
                      <Search className="w-5 h-5 text-muted-foreground" />
                      <Input
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-64 border-0 bg-transparent focus:ring-0"
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <UsersTable users={users} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="transactions" className="space-y-6">
              <Card className="glass-card shadow-xl">
                <CardHeader>
                  <CardTitle className="text-xl elegant-heading">Transaction History</CardTitle>
                </CardHeader>
                <CardContent>
                  <TransactionsTable transactions={transactions} />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
