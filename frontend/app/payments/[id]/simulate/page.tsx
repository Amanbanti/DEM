"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, Smartphone, Building2, Loader2 } from "lucide-react"
import { useParams, useRouter } from "next/navigation"

export default function PaymentSimulatePage() {
  const params = useParams()
  const router = useRouter()
  const [payment, setPayment] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)

  useEffect(() => {
    fetchPaymentDetails()
  }, [])

  const fetchPaymentDetails = async () => {
    try {
      const response = await fetch(`/api/payments/${params.id}/status`)
      const data = await response.json()

      if (data.success) {
        setPayment(data.data)
      }
    } catch (error) {
      console.error("Failed to fetch payment details:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleConfirmPayment = async (success: boolean) => {
    setProcessing(true)

    try {
      const response = await fetch(`/api/payments/${params.id}/confirm`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ success }),
      })

      const data = await response.json()

      if (data.success) {
        // Close the popup and redirect parent
        window.opener?.postMessage({ type: "payment_complete", success }, "*")
        window.close()
      }
    } catch (error) {
      console.error("Failed to confirm payment:", error)
    } finally {
      setProcessing(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "ETB",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-primary mx-auto mb-2 animate-spin" />
          <p className="text-muted-foreground">Loading payment details...</p>
        </div>
      </div>
    )
  }

  if (!payment) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="glass-card max-w-md">
          <CardContent className="text-center py-8">
            <XCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">Payment Not Found</h2>
            <p className="text-muted-foreground">The payment session has expired or is invalid.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="glass-card max-w-md w-full">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
            {payment.provider === "telebirr" ? (
              <Smartphone className="w-8 h-8 text-primary" />
            ) : (
              <Building2 className="w-8 h-8 text-secondary" />
            )}
          </div>
          <CardTitle className="text-2xl">
            {payment.provider === "telebirr" ? "Telebirr" : "CBE Birr"} Payment
          </CardTitle>
          <Badge variant="secondary" className="mx-auto">
            Demo Mode
          </Badge>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Payment Details */}
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{formatCurrency(payment.amount)}</div>
              <div className="text-sm text-muted-foreground">Payment Amount</div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Payment ID:</span>
                <span className="font-mono">{payment.paymentId.slice(-8)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Provider:</span>
                <span className="capitalize">{payment.provider}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status:</span>
                <Badge variant="secondary">{payment.status}</Badge>
              </div>
            </div>
          </div>

          {/* Demo Instructions */}
          <div className="bg-muted/20 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Demo Payment Simulation</h3>
            <p className="text-sm text-muted-foreground mb-3">
              This is a simulated payment interface. In a real implementation, you would be redirected to the actual{" "}
              {payment.provider} payment gateway.
            </p>
            <p className="text-xs text-muted-foreground">Choose an outcome to simulate the payment result:</p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={() => handleConfirmPayment(true)}
              disabled={processing}
              className="gap-2 bg-secondary hover:bg-secondary/90"
            >
              <CheckCircle className="w-4 h-4" />
              {processing ? "Processing..." : "Success"}
            </Button>
            <Button
              onClick={() => handleConfirmPayment(false)}
              disabled={processing}
              variant="destructive"
              className="gap-2"
            >
              <XCircle className="w-4 h-4" />
              {processing ? "Processing..." : "Failed"}
            </Button>
          </div>

          <div className="text-center">
            <Button variant="ghost" size="sm" onClick={() => window.close()}>
              Cancel Payment
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
