"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, Phone, Shield, Copy, Users, Sparkles } from "lucide-react"

interface LoginFormProps {
  onSuccess?: () => void
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const [step, setStep] = useState<"phone" | "otp">("phone")
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState("")
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [demoOtp, setDemoOtp] = useState("")

  const demoUsers = [
    { phone: "+251911111111", name: "Demo Admin", role: "admin" },
    { phone: "+251922222222", name: "Demo User", role: "P2 Member" },
    { phone: "+251933333333", name: "Demo Intern", role: "Intern" },
  ]

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const fillDemoCredentials = (phone: string, name: string) => {
    setPhone(phone)
    setName(name)
  }

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      })

      const data = await response.json()

      if (data.success) {
        setStep("otp")
        if (data.data?.otp) {
          setDemoOtp(data.data.otp)
        }
      } else {
        setError(data.error || "Failed to send OTP")
      }
    } catch (err) {
      setError("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, otp, name }),
      })

      const data = await response.json()

      if (data.success) {
        onSuccess?.()
        window.location.href = "/dashboard"
      } else {
        setError(data.error || "Invalid OTP")
      }
    } catch (err) {
      setError("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      <Card className="glass-card border-primary/30 shadow-2xl">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
              <Users className="w-4 h-4 text-primary" />
            </div>
            <div>
              <CardTitle className="text-base elegant-heading">Demo Access</CardTitle>
              <CardDescription className="text-xs">Quick login credentials</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {demoUsers.map((user, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 rounded-xl bg-muted/30 backdrop-blur-sm border border-primary/10 hover:border-primary/20 transition-all duration-200"
            >
              <div className="flex-1">
                <p className="text-sm font-medium text-white">{user.name}</p>
                <p className="text-xs text-white/70">
                  {user.phone} • {user.role}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => copyToClipboard(user.phone)}
                  className="h-7 w-7 p-0 hover:bg-white/10"
                >
                  <Copy className="w-3 h-3" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => fillDemoCredentials(user.phone, user.name)}
                  className="h-7 px-3 text-xs bg-primary/20 border-primary/30 text-white hover:bg-primary/30"
                >
                  Use
                </Button>
              </div>
            </div>
          ))}
          <p className="text-xs text-white/60 mt-3 text-center premium-text">
            Click "Use" to auto-fill credentials, then "Send OTP" to get demo code
          </p>
        </CardContent>
      </Card>

      <Card className="glass-card shadow-2xl border-primary/20">
        <CardHeader className="text-center pb-6">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <CardTitle className="text-3xl font-light text-white elegant-heading">
            {step === "phone" ? "Welcome Back" : "Verify Access"}
          </CardTitle>
          <CardDescription className="text-white/70 text-base premium-text">
            {step === "phone" ? "Enter your phone number to continue" : "Enter the OTP sent to your phone"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {error && (
            <Alert variant="destructive" className="bg-destructive/10 border-destructive/30">
              <AlertDescription className="text-white">{error}</AlertDescription>
            </Alert>
          )}

          {demoOtp && (
            <Alert className="bg-primary/10 border-primary/30 shadow-lg">
              <Sparkles className="w-4 h-4 text-primary" />
              <AlertDescription className="text-primary font-medium">
                <strong>Demo OTP:</strong> {demoOtp}
              </AlertDescription>
            </Alert>
          )}

          {step === "phone" ? (
            <form onSubmit={handleSendOtp} className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="phone" className="text-white/90 font-medium">
                  Phone Number
                </Label>
                <div className="relative">
                  <Phone className="absolute left-4 top-4 h-5 w-5 text-white/60" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+251 9XX XXX XXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="pl-12 h-12 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-primary/50 focus:bg-white/15"
                    required
                  />
                </div>
              </div>
              <div className="space-y-3">
                <Label htmlFor="name" className="text-white/90 font-medium">
                  Full Name (Optional)
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-12 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-primary/50 focus:bg-white/15"
                />
              </div>
              <Button
                type="submit"
                className="w-full h-12 text-base font-medium bg-primary hover:bg-primary/90 shadow-lg"
                disabled={loading}
              >
                {loading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                Send OTP
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="otp" className="text-white/90 font-medium">
                  OTP Code
                </Label>
                <Input
                  id="otp"
                  type="text"
                  placeholder="Enter 4-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={4}
                  className="text-center text-3xl tracking-[0.5em] h-16 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-primary/50 focus:bg-white/15"
                  required
                />
              </div>
              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep("phone")}
                  className="flex-1 h-12 bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  className="flex-1 h-12 bg-primary hover:bg-primary/90 shadow-lg"
                  disabled={loading}
                >
                  {loading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                  Verify
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
