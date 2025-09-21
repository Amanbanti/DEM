export interface User {
  id: string
  name: string
  phone: string
  email?: string
  role: "user" | "admin"
  wallet: number
  membershipId?: string
  referrerId?: string
  isActive: boolean
  profileImage?: string
  createdAt: Date
  updatedAt: Date
  membership?: Membership
}

export interface Membership {
  id: string
  code: string
  name: string
  deposit: number
  recoveryCycle: number
  dailyIncome: number
  tasksPerDay: number
  commissionPerTask: number
  annualIncome: number
  color: string
  isActive: boolean
}

export interface Transaction {
  id: string
  userId: string
  type: "RECHARGE" | "WITHDRAWAL" | "EARNING" | "COMMISSION" | "REFERRAL_BONUS"
  amount: number
  provider?: string
  status: "PENDING" | "SUCCESS" | "FAILED" | "CANCELLED"
  description?: string
  metadata?: string
  createdAt: Date
  updatedAt: Date
}

export interface Task {
  id: string
  userId: string
  title: string
  description?: string
  amount: number
  videoUrl?: string
  thumbnailUrl?: string
  completed: boolean
  completedAt?: Date
  createdAt: Date
  updatedAt: Date
}

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}
