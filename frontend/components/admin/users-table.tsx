"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MoreHorizontal, Eye, UserCheck, UserX, Search } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { User, Membership } from "@/lib/types"

interface UsersTableProps {
  users: (User & {
    membership?: Membership
    _count: {
      transactions: number
      tasks: number
    }
  })[]
}

const generateDummyUsers = () => {
  const names = [
    "Ahmed Ali",
    "Fatima Hassan",
    "Mohammed Ibrahim",
    "Aisha Omar",
    "Yusuf Ahmed",
    "Zara Mohammed",
    "Omar Hassan",
    "Hanan Ali",
    "Ibrahim Yusuf",
    "Maryam Ahmed",
  ]
  const phones = [
    "+251911234567",
    "+251922345678",
    "+251933456789",
    "+251944567890",
    "+251955678901",
    "+251966789012",
    "+251977890123",
    "+251988901234",
    "+251999012345",
    "+251900123456",
  ]

  const dummyUsers = []

  for (let i = 0; i < 25; i++) {
    const randomName = names[Math.floor(Math.random() * names.length)]
    const randomPhone = phones[Math.floor(Math.random() * phones.length)]
    const wallet = Math.floor(Math.random() * 10000) + 100

    dummyUsers.push({
      id: `dummy-${i}`,
      name: randomName,
      phone: randomPhone,
      wallet: wallet,
      isActive: Math.random() > 0.2,
      createdAt: new Date(Date.now() - Math.floor(Math.random() * 365 * 24 * 60 * 60 * 1000)),
      membership:
        Math.random() > 0.6
          ? {
              name: "VIP Gold",
              code: "GOLD",
              color: "#FFD700",
            }
          : Math.random() > 0.3
            ? {
                name: "VIP Silver",
                code: "SILVER",
                color: "#C0C0C0",
              }
            : null,
      _count: {
        transactions: Math.floor(Math.random() * 50) + 1,
        tasks: Math.floor(Math.random() * 100) + 5,
      },
    })
  }

  return dummyUsers
}

export function UsersTable({ users }: UsersTableProps) {
  const [allUsers] = useState(() => {
    const dummyData = generateDummyUsers()
    return [...dummyData, ...users].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  })

  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredUsers = allUsers.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.phone.includes(searchTerm)
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && user.isActive) ||
      (statusFilter === "inactive" && !user.isActive)
    return matchesSearch && matchesStatus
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
    }).format(new Date(date))
  }

  const maskPhone = (phone: string) => {
    return phone.replace(/(\+\d{3})(\d{2})(\d+)(\d{2})/, "$1$2****$4")
  }

  const handleActivateUser = (userId: string) => {
    console.log(`[v0] Activating user: ${userId}`)
    // In real app, this would call an API
  }

  const handleDeactivateUser = (userId: string) => {
    console.log(`[v0] Deactivating user: ${userId}`)
    // In real app, this would call an API
  }

  return (
    <div className="space-y-4">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-primary" />
            User Management Controls
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search users by name or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={statusFilter === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter("all")}
              >
                All ({allUsers.length})
              </Button>
              <Button
                variant={statusFilter === "active" ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter("active")}
              >
                Active ({allUsers.filter((u) => u.isActive).length})
              </Button>
              <Button
                variant={statusFilter === "inactive" ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter("inactive")}
              >
                Inactive ({allUsers.filter((u) => !u.isActive).length})
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="rounded-md border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/20">
              <TableHead>User</TableHead>
              <TableHead>Membership</TableHead>
              <TableHead>Wallet</TableHead>
              <TableHead>Transactions</TableHead>
              <TableHead>Tasks</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.map((user: any) => (
              <TableRow key={user.id} className="hover:bg-muted/10">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border-2 border-primary/20">
                      <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                        {user.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{user.name}</div>
                      <div className="text-xs text-muted-foreground">{maskPhone(user.phone)}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  {user.membership ? (
                    <Badge
                      variant="outline"
                      style={{
                        borderColor: user.membership.color,
                        color: user.membership.color,
                        backgroundColor: `${user.membership.color}20`,
                      }}
                      className="font-semibold"
                    >
                      {user.membership.code}
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-muted-foreground">
                      None
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="font-medium text-primary">{formatCurrency(user.wallet)}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                    {user._count.transactions}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    {user._count.tasks}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">{formatDate(user.createdAt)}</TableCell>
                <TableCell>
                  <Badge
                    variant={user.isActive ? "default" : "secondary"}
                    className={user.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
                  >
                    {user.isActive ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        {user.isActive ? (
                          <DropdownMenuItem onClick={() => handleDeactivateUser(user.id)}>
                            <UserX className="mr-2 h-4 w-4" />
                            Deactivate
                          </DropdownMenuItem>
                        ) : (
                          <DropdownMenuItem onClick={() => handleActivateUser(user.id)}>
                            <UserCheck className="mr-2 h-4 w-4" />
                            Activate
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">No users found matching your criteria.</div>
      )}
    </div>
  )
}
