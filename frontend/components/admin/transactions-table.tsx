"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowUpRight, ArrowDownLeft, Play, Gift, CreditCard, Building2, Smartphone, Check, X } from "lucide-react"
import type { Transaction, User } from "@/lib/types"

interface TransactionsTableProps {
  transactions: (Transaction & {
    user: Pick<User, "name" | "phone">
  })[]
}

const generateDummyTransactions = () => {
  const names = ["Ahmed Ali", "Fatima Hassan", "Mohammed Ibrahim", "Aisha Omar", "Yusuf Ahmed"]
  const phones = ["+251911234567", "+251922345678", "+251933456789", "+251944567890", "+251955678901"]

  const dummyTransactions = []

  for (let i = 0; i < 15; i++) {
    const randomName = names[Math.floor(Math.random() * names.length)]
    const randomPhone = phones[Math.floor(Math.random() * phones.length)]
    const isCBE = Math.random() > 0.5
    const amount = Math.floor(Math.random() * 5000) + 100

    dummyTransactions.push({
      id: `dummy-${i}`,
      type: "RECHARGE",
      amount: amount,
      status: Math.random() > 0.7 ? "PENDING" : "SUCCESS",
      description: isCBE ? `CBE Birr deposit - ${amount} ETB` : `TeleBirr deposit - ${amount} ETB`,
      createdAt: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)),
      user: {
        name: randomName,
        phone: randomPhone,
      },
      paymentMethod: isCBE ? "CBE" : "TELEBIRR",
    })
  }

  return dummyTransactions
}

export function TransactionsTable({ transactions }: TransactionsTableProps) {
  const [allTransactions] = useState(() => {
    const dummyData = generateDummyTransactions()
    return [...dummyData, ...transactions].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
  })

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "ETB",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date))
  }

  const getTransactionIcon = (type: string, paymentMethod?: string) => {
    if (paymentMethod === "CBE") {
      return <Building2 className="w-4 h-4 text-orange-400" />
    }
    if (paymentMethod === "TELEBIRR") {
      return <Smartphone className="w-4 h-4 text-cyan-400" />
    }

    switch (type) {
      case "RECHARGE":
        return <ArrowDownLeft className="w-4 h-4 text-primary" />
      case "WITHDRAWAL":
        return <ArrowUpRight className="w-4 h-4 text-destructive" />
      case "EARNING":
        return <Play className="w-4 h-4 text-secondary" />
      case "COMMISSION":
        return <Gift className="w-4 h-4 text-purple-400" />
      default:
        return <CreditCard className="w-4 h-4 text-muted-foreground" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "SUCCESS":
        return "default"
      case "PENDING":
        return "secondary"
      case "FAILED":
        return "destructive"
      default:
        return "outline"
    }
  }

  const maskPhone = (phone: string) => {
    return phone.replace(/(\+\d{3})(\d{2})(\d+)(\d{2})/, "$1$2****$4")
  }

  const handleApprove = (transactionId: string) => {
    console.log(`[v0] Approving transaction: ${transactionId}`)
    // In real app, this would call an API
  }

  const handleReject = (transactionId: string) => {
    console.log(`[v0] Rejecting transaction: ${transactionId}`)
    // In real app, this would call an API
  }

  return (
    <div className="rounded-md border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/20">
            <TableHead>Type</TableHead>
            <TableHead>User</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {allTransactions.map((transaction: any) => (
            <TableRow key={transaction.id} className="hover:bg-muted/10">
              <TableCell>
                <div className="flex items-center gap-2">
                  {getTransactionIcon(transaction.type, transaction.paymentMethod)}
                  <div>
                    <span className="font-medium">{transaction.type}</span>
                    {transaction.paymentMethod && (
                      <div className="text-xs text-muted-foreground">via {transaction.paymentMethod}</div>
                    )}
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div>
                  <div className="font-medium">{transaction.user.name}</div>
                  <div className="text-xs text-muted-foreground">{maskPhone(transaction.user.phone)}</div>
                </div>
              </TableCell>
              <TableCell className="font-medium">
                <span className={transaction.amount >= 0 ? "text-secondary" : "text-destructive"}>
                  {transaction.amount >= 0 ? "+" : ""}
                  {formatCurrency(transaction.amount)}
                </span>
              </TableCell>
              <TableCell>
                <Badge variant={getStatusColor(transaction.status) as any}>{transaction.status}</Badge>
              </TableCell>
              <TableCell className="text-muted-foreground max-w-[200px] truncate">{transaction.description}</TableCell>
              <TableCell className="text-muted-foreground">{formatDate(transaction.createdAt)}</TableCell>
              <TableCell>
                {transaction.status === "PENDING" && (
                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 w-8 p-0 text-green-600 hover:bg-green-50 border-green-200 bg-transparent"
                      onClick={() => handleApprove(transaction.id)}
                    >
                      <Check className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 w-8 p-0 text-red-600 hover:bg-red-50 border-red-200 bg-transparent"
                      onClick={() => handleReject(transaction.id)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
