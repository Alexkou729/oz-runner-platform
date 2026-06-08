export type OrderStatus = 'pending' | 'accepted' | 'picked_up' | 'in_transit' | 'delivered' | 'cancelled'
export type OrderType = 'buy' | 'deliver' | 'pickup' | 'queue'
export type UserRole = 'customer' | 'runner' | 'admin'
export type RunnerStatus = 'active' | 'inactive' | 'pending'

export interface OrderItem {
  id: string
  name: string
  quantity: number
  price?: number
  notes?: string
}

export interface Order {
  id: string
  userId: string
  runnerId?: string
  status: OrderStatus
  type: OrderType
  title: string
  description?: string
  fromAddress?: string
  toAddress: string
  price: number
  tip: number
  createdAt: string
  updatedAt: string
  completedAt?: string
  rating?: number
  review?: string
  items: OrderItem[]
  user?: { name: string; phone: string }
  runner?: { name: string; phone: string }
}

export interface User {
  id: string
  phone: string
  name: string
  email?: string
  role: UserRole
  avatar?: string
  runnerStatus?: RunnerStatus
  runnerRating?: number
  runnerBalance?: number
  totalDeliveries?: number
  createdAt: string
}

export interface DashboardStats {
  totalOrders: number
  todayOrders: number
  totalUsers: number
  totalRunners: number
  activeRunners: number
  revenue: number
  pendingOrders: number
}
