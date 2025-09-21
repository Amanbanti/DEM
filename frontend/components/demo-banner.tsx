"use client"

import { AlertTriangle } from "lucide-react"

export function DemoBanner() {
  if (process.env.NEXT_PUBLIC_DEMO_MODE !== "true") return null

  return (
    <div className="demo-banner">
      <div className="flex items-center justify-center gap-2">
        <AlertTriangle className="w-4 h-4" />
        <span>DEMO MODE — NO REAL PAYMENTS — FOR DEVELOPMENT ONLY</span>
        <AlertTriangle className="w-4 h-4" />
      </div>
    </div>
  )
}
