"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Package,
  Search,
  Filter,
  ChevronRight,
  Calendar,
  Clock,
  CheckCircle2,
  Truck,
  AlertCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type OrderStatus = "processing" | "shipped" | "delivered" | "pending" | "cancelled"

interface Order {
  id: string
  orderNumber: string
  poNumber: string
  orderDate: string
  status: OrderStatus
  items: number
  total: string
  estimatedDelivery: string
  customer: string
}

const orders: Order[] = [
  {
    id: "1",
    orderNumber: "ORD-2024-001",
    poNumber: "PO-45678",
    orderDate: "Jan 15, 2024",
    status: "shipped",
    items: 12,
    total: "$4,250.00",
    estimatedDelivery: "Jan 22, 2024",
    customer: "Acme Corporation",
  },
  {
    id: "2",
    orderNumber: "ORD-2024-002",
    poNumber: "PO-45679",
    orderDate: "Jan 14, 2024",
    status: "processing",
    items: 8,
    total: "$2,150.00",
    estimatedDelivery: "Jan 24, 2024",
    customer: "Acme Corporation",
  },
  {
    id: "3",
    orderNumber: "ORD-2024-003",
    poNumber: "PO-45680",
    orderDate: "Jan 12, 2024",
    status: "delivered",
    items: 15,
    total: "$6,780.00",
    estimatedDelivery: "Jan 18, 2024",
    customer: "Acme Corporation",
  },
  {
    id: "4",
    orderNumber: "ORD-2024-004",
    poNumber: "PO-45681",
    orderDate: "Jan 10, 2024",
    status: "delivered",
    items: 5,
    total: "$1,890.00",
    estimatedDelivery: "Jan 16, 2024",
    customer: "Acme Corporation",
  },
  {
    id: "5",
    orderNumber: "ORD-2024-005",
    poNumber: "PO-45682",
    orderDate: "Jan 8, 2024",
    status: "pending",
    items: 20,
    total: "$8,450.00",
    estimatedDelivery: "TBD",
    customer: "Acme Corporation",
  },
  {
    id: "6",
    orderNumber: "ORD-2024-006",
    poNumber: "PO-45683",
    orderDate: "Jan 5, 2024",
    status: "delivered",
    items: 3,
    total: "$950.00",
    estimatedDelivery: "Jan 12, 2024",
    customer: "Acme Corporation",
  },
]

const statusConfig: Record<
  OrderStatus,
  { label: string; color: string; icon: React.ComponentType<{ className?: string }> }
> = {
  processing: {
    label: "Processing",
    color: "bg-brand-orange/10 text-brand-orange border-brand-orange/20",
    icon: Clock,
  },
  shipped: {
    label: "Shipped",
    color: "bg-brand-blue/10 text-brand-blue border-brand-blue/20",
    icon: Truck,
  },
  delivered: {
    label: "Delivered",
    color: "bg-brand-teal/10 text-brand-teal border-brand-teal/20",
    icon: CheckCircle2,
  },
  pending: {
    label: "Pending",
    color: "bg-muted text-muted-foreground border-border",
    icon: AlertCircle,
  },
  cancelled: {
    label: "Cancelled",
    color: "bg-destructive/10 text-destructive border-destructive/20",
    icon: AlertCircle,
  },
}

export function OrdersList() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.poNumber.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-brand-blue/10 flex items-center justify-center">
                <Package className="h-5 w-5 text-brand-blue" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">{orders.length}</p>
                <p className="text-sm text-muted-foreground">Total Orders</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-brand-orange/10 flex items-center justify-center">
                <Clock className="h-5 w-5 text-brand-orange" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {orders.filter((o) => o.status === "processing").length}
                </p>
                <p className="text-sm text-muted-foreground">Processing</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-brand-blue/10 flex items-center justify-center">
                <Truck className="h-5 w-5 text-brand-blue" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {orders.filter((o) => o.status === "shipped").length}
                </p>
                <p className="text-sm text-muted-foreground">In Transit</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-brand-teal/10 flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5 text-brand-teal" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {orders.filter((o) => o.status === "delivered").length}
                </p>
                <p className="text-sm text-muted-foreground">Delivered</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Orders Table */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle className="text-lg font-semibold">All Orders</CardTitle>
            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search by order or PO..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-56 pl-9 bg-muted/50 border-0"
                />
              </div>
              {/* Status Filter */}
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-36 bg-muted/50 border-0">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="shipped">Shipped</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Order
                </TableHead>
                <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  PO Number
                </TableHead>
                <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Date
                </TableHead>
                <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Items
                </TableHead>
                <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Total
                </TableHead>
                <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Status
                </TableHead>
                <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Est. Delivery
                </TableHead>
                <TableHead className="w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => {
                const status = statusConfig[order.status]
                const StatusIcon = status.icon
                return (
                  <TableRow key={order.id} className="group cursor-pointer">
                    <TableCell className="font-medium text-foreground font-mono">
                      <Link 
                        href={`/orders/${order.id}`}
                        className="hover:text-brand-blue transition-colors"
                      >
                        {order.orderNumber}
                      </Link>
                    </TableCell>
                    <TableCell className="text-muted-foreground font-mono">
                      {order.poNumber}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {order.orderDate}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      <span className="font-mono">{order.items}</span> items
                    </TableCell>
                    <TableCell className="font-medium text-foreground font-mono">
                      {order.total}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={cn("gap-1.5 font-medium", status.color)}
                      >
                        <StatusIcon className="h-3 w-3" />
                        {status.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {order.estimatedDelivery}
                    </TableCell>
                    <TableCell>
                      <Link href={`/orders/${order.id}`}>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>

          {filteredOrders.length === 0 && (
            <div className="py-12 text-center">
              <Package className="h-12 w-12 mx-auto text-muted-foreground/50" />
              <p className="mt-4 text-muted-foreground">No orders found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
