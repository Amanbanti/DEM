"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowUpRight, Smartphone, Building2, Loader2 } from "lucide-react"
import type { User } from "@/lib/types"

interface WithdrawalFormProps {
  user: User
  onSuccess?: () => void
}

export function WithdrawalForm({ user, onSuccess }: WithdrawalFormProps) {
  const [amount, setAmount] = useState("")
  const [provider, setProvider] = useState("telebirr")
  const [accountNumber, setAccountNumber] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "ETB",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/withdraw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Number.parseFloat(amount),
          provider,
          accountNumber,
        }),
      })

      const data = await response.json()

      if (data.success) {
        onSuccess?.()
        setAmount("")
        setAccountNumber("")
      } else {
        setError(data.error || "Failed to create withdrawal")
      }
    } catch (err) {
      setError("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const maxWithdrawal = Math.max(0, user.wallet - 100) // Keep minimum balance

  return (
    <Card className="glass-card max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ArrowUpRight className="w-5 h-5 text-destructive" />
          Withdraw Funds
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 p-3 bg-muted/20 rounded-lg">
          <div className="text-sm text-muted-foreground">Available Balance</div>
          <div className="text-2xl font-bold text-primary">{formatCurrency(user.wallet)}</div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Payment Provider */}
          <div className="space-y-3">
            <Label>Withdrawal Method</Label>
            <RadioGroup value={provider} onValueChange={setProvider}>
              <div className="flex items-center space-x-2 p-3 border border-border rounded-lg hover:bg-muted/20">
                <RadioGroupItem value="telebirr" id="telebirr-withdraw" />
                <Label htmlFor="telebirr-withdraw" className="flex items-center gap-2 cursor-pointer flex-1">
                  <Smartphone className="w-4 h-4 text-primary" />
                  <div>
                    <div className="font-medium">Telebirr</div>
                    <div className="text-xs text-muted-foreground">Mobile wallet</div>
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 border border-border rounded-lg hover:bg-muted/20">
                <RadioGroupItem value="cbebirr" id="cbebirr-withdraw" />
                <Label htmlFor="cbebirr-withdraw" className="flex items-center gap-2 cursor-pointer flex-1">
                  <Building2 className="w-4 h-4 text-secondary" />
                  <div>
                    <div className="font-medium">CBE Birr</div>
                    <div className="text-xs text-muted-foreground">Bank account</div>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Account Number */}
          <div className="space-y-2">
            <Label htmlFor="accountNumber">{provider === "telebirr" ? "Phone Number" : "Account Number"}</Label>
            <Input
              id="accountNumber"
              type="text"
              placeholder={provider === "telebirr" ? "+251 9XX XXX XXX" : "Account number"}
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              required
            />
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <Label htmlFor="withdrawAmount">Amount (ETB)</Label>
            <Input
              id="withdrawAmount"
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="100"
              max={maxWithdrawal}
              required
            />
            <div className="text-xs text-muted-foreground">
              Minimum: 100 ETB, Maximum: {formatCurrency(maxWithdrawal)}
            </div>
          </div>

          <Alert className="bg-yellow-500/10 border-yellow-500/20">
            <AlertDescription className="text-yellow-600 dark:text-yellow-400">
              Withdrawals are processed within 24 hours. A minimum balance of 100 ETB will be maintained.
            </AlertDescription>
          </Alert>

          <Button
            type="submit"
            className="w-full"
            disabled={loading || !amount || !accountNumber || Number.parseFloat(amount) > maxWithdrawal}
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {loading ? "Processing..." : `Withdraw ${amount ? Number.parseFloat(amount).toLocaleString() : ""} ETB`}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
