"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CreditCard, Smartphone, Building2, Loader2 } from "lucide-react"

interface RechargeFormProps {
  onSuccess?: () => void
}

export function RechargeForm({ onSuccess }: RechargeFormProps) {
  const [amount, setAmount] = useState("")
  const [provider, setProvider] = useState("telebirr")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const quickAmounts = [1000, 2400, 5000, 10000, 25000, 50000]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/payments/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Number.parseFloat(amount),
          provider,
        }),
      })

      const data = await response.json()

      if (data.success) {
        // Simulate payment process
        window.open(data.data.paymentUrl, "_blank", "width=600,height=700")
        onSuccess?.()
      } else {
        setError(data.error || "Failed to create payment")
      }
    } catch (err) {
      setError("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="glass-card max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-primary" />
          Recharge Wallet
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Payment Provider */}
          <div className="space-y-3">
            <Label>Payment Method</Label>
            <RadioGroup value={provider} onValueChange={setProvider}>
              <div className="flex items-center space-x-2 p-3 border border-border rounded-lg hover:bg-muted/20">
                <RadioGroupItem value="telebirr" id="telebirr" />
                <Label htmlFor="telebirr" className="flex items-center gap-2 cursor-pointer flex-1">
                  <Smartphone className="w-4 h-4 text-primary" />
                  <div>
                    <div className="font-medium">Telebirr</div>
                    <div className="text-xs text-muted-foreground">Mobile payment</div>
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 border border-border rounded-lg hover:bg-muted/20">
                <RadioGroupItem value="cbebirr" id="cbebirr" />
                <Label htmlFor="cbebirr" className="flex items-center gap-2 cursor-pointer flex-1">
                  <Building2 className="w-4 h-4 text-secondary" />
                  <div>
                    <div className="font-medium">CBE Birr</div>
                    <div className="text-xs text-muted-foreground">Bank transfer</div>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Quick Amount Buttons */}
          <div className="space-y-3">
            <Label>Quick Amounts</Label>
            <div className="grid grid-cols-3 gap-2">
              {quickAmounts.map((quickAmount) => (
                <Button
                  key={quickAmount}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setAmount(quickAmount.toString())}
                  className="bg-transparent"
                >
                  {quickAmount.toLocaleString()} ETB
                </Button>
              ))}
            </div>
          </div>

          {/* Custom Amount */}
          <div className="space-y-2">
            <Label htmlFor="amount">Amount (ETB)</Label>
            <Input
              id="amount"
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="100"
              max="1000000"
              required
            />
            <div className="text-xs text-muted-foreground">Minimum: 100 ETB, Maximum: 1,000,000 ETB</div>
          </div>

          <Button type="submit" className="w-full" disabled={loading || !amount}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {loading ? "Processing..." : `Recharge ${amount ? Number.parseFloat(amount).toLocaleString() : ""} ETB`}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
