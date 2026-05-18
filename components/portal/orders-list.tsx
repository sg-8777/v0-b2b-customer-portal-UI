"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  Package,
  Search,
  Filter,
  ChevronDown,
  Calendar,
  Clock,
  CheckCircle2,
  Truck,
  AlertCircle,
  RotateCcw,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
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
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [dateFilter, setDateFilter] = useState<string>("all")
  const [sortColumn, setSortColumn] = useState<string>("orderDate")
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc")

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.poNumber.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const hasActiveFilters = searchQuery !== "" || statusFilter !== "all" || dateFilter !== "all"

  const clearFilters = () => {
    setSearchQuery("")
    setStatusFilter("all")
    setDateFilter("all")
  }

  const handleRowClick = (orderId: string) => {
    router.push(`/orders/${orderId}`)
  }

  const toggleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortColumn(column)
      setSortDirection("desc")
    }
  }

  // Calculate stats
  const totalOrders = orders.length
  const processingCount = orders.filter((o) => o.status === "processing").length
  const inTransitCount = orders.filter((o) => o.status === "shipped").length
  const deliveredCount = orders.filter((o) => o.status === "delivered").length

  const getPercentage = (count: number) => {
    return ((count / totalOrders) * 100).toFixed(1)
  }

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Orders */}
        <Card className="border border-border shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-start gap-4">
              <div className="h-14 w-14 rounded-xl bg-brand-blue/10 flex items-center justify-center flex-shrink-0">
                <Package className="h-7 w-7 text-brand-blue" />
              </div>
              <div className="flex flex-col">
                <p className="text-3xl font-bold text-foreground">{totalOrders}</p>
                <p className="text-sm font-medium text-muted-foreground">Total Orders</p>
                <p className="text-xs text-muted-foreground mt-1">All time</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Processing */}
        <Card className="border border-border shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-start gap-4">
              <div className="h-14 w-14 rounded-xl bg-brand-orange/10 flex items-center justify-center flex-shrink-0">
                <Clock className="h-7 w-7 text-brand-orange" />
              </div>
              <div className="flex flex-col">
                <p className="text-3xl font-bold text-foreground">{processingCount}</p>
                <p className="text-sm font-medium text-muted-foreground">Processing</p>
                <p className="text-xs text-muted-foreground mt-1">{getPercentage(processingCount)}% of orders</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* In Transit */}
        <Card className="border border-border shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-start gap-4">
              <div className="h-14 w-14 rounded-xl bg-brand-blue/10 flex items-center justify-center flex-shrink-0">
                <Truck className="h-7 w-7 text-brand-blue" />
              </div>
              <div className="flex flex-col">
                <p className="text-3xl font-bold text-foreground">{inTransitCount}</p>
                <p className="text-sm font-medium text-muted-foreground">In Transit</p>
                <p className="text-xs text-muted-foreground mt-1">{getPercentage(inTransitCount)}% of orders</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Delivered */}
        <Card className="border border-border shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-start gap-4">
              <div className="h-14 w-14 rounded-xl bg-brand-teal/10 flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="h-7 w-7 text-brand-teal" />
              </div>
              <div className="flex flex-col">
                <p className="text-3xl font-bold text-foreground">{deliveredCount}</p>
                <p className="text-sm font-medium text-muted-foreground">Delivered</p>
                <p className="text-xs text-muted-foreground mt-1">{getPercentage(deliveredCount)}% of orders</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Orders Table Card */}
      <Card className="border border-border shadow-sm">
        <CardContent className="p-0">
          {/* Filter Row */}
          <div className="grid min-h-[88px] grid-cols-[1fr_auto] items-center gap-6 px-6 border-b border-border">
            {/* Left group */}
            <div className="flex items-center gap-5">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search by order or PO number"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-[320px] pl-9 h-11 bg-card border-border rounded-md"
                />
              </div>

              {/* Filters Button */}
              <Button variant="outline" size="sm" className="h-11 px-5 gap-2 bg-card">
                <Filter className="h-4 w-4" />
                Filters
              </Button>

              {/* Status Dropdown with floating label on border */}
              <div className="relative flex h-11 items-center">
                <span className="absolute left-3 top-0 z-10 -translate-y-1/2 bg-card px-1.5 text-xs text-muted-foreground">
                  Status
                </span>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px] h-11 bg-card border-border">
                    <SelectValue placeholder="All Statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="shipped">Shipped</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Order Date Dropdown with floating label on border */}
              <div className="relative flex h-11 items-center">
                <span className="absolute left-3 top-0 z-10 -translate-y-1/2 bg-card px-1.5 text-xs text-muted-foreground">
                  Order Date
                </span>
                <Select value={dateFilter} onValueChange={setDateFilter}>
                  <SelectTrigger className="w-[170px] h-11 bg-card border-border">
                    <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                    <SelectValue placeholder="All Dates" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Dates</SelectItem>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="month">This Month</SelectItem>
                    <SelectItem value="quarter">This Quarter</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Right group */}
            <div className="flex items-center gap-4">
              {/* Clear Filters - always show */}
              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
                className="h-11 gap-2 text-muted-foreground hover:text-foreground bg-card"
              >
                <RotateCcw className="h-4 w-4" />
                Clear filters
              </Button>

              {/* Results Count */}
              <span className="text-sm font-semibold text-foreground">
                {filteredOrders.length} results
              </span>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <Table className="w-full table-fixed">
              <colgroup>
                <col className="w-[190px]" />
                <col className="w-[160px]" />
                <col className="w-[190px]" />
                <col className="w-[130px]" />
                <col className="w-[150px]" />
                <col className="w-[180px]" />
                <col className="w-[190px]" />
              </colgroup>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-b border-border">
                  <TableHead className="table-header text-muted-foreground pl-4">
                    Order
                  </TableHead>
                  <TableHead className="table-header text-muted-foreground">
                    PO Number
                  </TableHead>
                  <TableHead 
                    className="table-header text-muted-foreground cursor-pointer select-none"
                    onClick={() => toggleSort("orderDate")}
                  >
                    <div className="flex items-center gap-1">
                      Order Date
                      <ChevronDown className={cn(
                        "h-3.5 w-3.5 transition-transform",
                        sortColumn === "orderDate" && sortDirection === "asc" && "rotate-180"
                      )} />
                    </div>
                  </TableHead>
                  <TableHead className="table-header text-muted-foreground">
                    Items
                  </TableHead>
                  <TableHead className="table-header text-muted-foreground">
                    Total
                  </TableHead>
                  <TableHead className="table-header text-muted-foreground">
                    Status
                  </TableHead>
                  <TableHead className="table-header text-muted-foreground">
                    Est. Delivery
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => {
                  const status = statusConfig[order.status]
                  const StatusIcon = status.icon
                  return (
                    <TableRow 
                      key={order.id} 
                      className="group cursor-pointer table-body h-[72px] hover:bg-muted/50 transition-colors"
                      onClick={() => handleRowClick(order.id)}
                    >
                      <TableCell className="table-value-important text-foreground identifier pl-4">
                        {order.orderNumber}
                      </TableCell>
                      <TableCell className="text-muted-foreground identifier">
                        {order.poNumber}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          <span className="tabular-nums">{order.orderDate}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground tabular-nums">
                        {order.items} items
                      </TableCell>
                      <TableCell className="numeric whitespace-nowrap font-medium text-foreground">
                        {order.total}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={cn("gap-1 text-xs font-medium px-2 py-0.5", status.color)}
                        >
                          <StatusIcon className="h-3 w-3" />
                          {status.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground tabular-nums">
                        {order.estimatedDelivery}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>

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
