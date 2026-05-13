"use client"

import { Eye, MoreHorizontal } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const orders = [
  {
    id: "ORD-2024-0847",
    product: "Industrial Valve Assembly",
    quantity: 250,
    total: "$12,500.00",
    status: "shipped",
    date: "May 12, 2026",
  },
  {
    id: "ORD-2024-0846",
    product: "Copper Piping Kit",
    quantity: 100,
    total: "$4,200.00",
    status: "processing",
    date: "May 11, 2026",
  },
  {
    id: "ORD-2024-0845",
    product: "Steel Flanges (Set of 50)",
    quantity: 50,
    total: "$2,750.00",
    status: "delivered",
    date: "May 10, 2026",
  },
  {
    id: "ORD-2024-0844",
    product: "PVC Connector Bundle",
    quantity: 500,
    total: "$1,875.00",
    status: "delivered",
    date: "May 8, 2026",
  },
  {
    id: "ORD-2024-0843",
    product: "Brass Fittings Assortment",
    quantity: 200,
    total: "$3,600.00",
    status: "delivered",
    date: "May 5, 2026",
  },
]

const statusStyles: Record<string, { label: string; className: string }> = {
  shipped: {
    label: "Shipped",
    className: "bg-brand-blue/10 text-brand-blue hover:bg-brand-blue/20",
  },
  processing: {
    label: "Processing",
    className: "bg-brand-orange/10 text-brand-orange hover:bg-brand-orange/20",
  },
  delivered: {
    label: "Delivered",
    className: "bg-brand-teal/10 text-brand-teal hover:bg-brand-teal/20",
  },
  pending: {
    label: "Pending",
    className: "bg-muted text-muted-foreground hover:bg-muted",
  },
}

export function RecentOrdersTable() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div>
          <CardTitle className="text-lg font-semibold text-foreground">
            Recent Orders
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            Your latest order activity
          </p>
        </div>
        <Button variant="outline" size="sm" className="text-brand-blue border-brand-blue/30 hover:bg-brand-blue/5">
          View All Orders
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Order ID
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Product
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider text-right">
                Qty
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider text-right">
                Total
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Status
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Date
              </TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => {
              const status = statusStyles[order.status]
              return (
                <TableRow key={order.id} className="group">
                  <TableCell className="font-medium text-brand-blue">
                    {order.id}
                  </TableCell>
                  <TableCell className="max-w-[200px] truncate">
                    {order.product}
                  </TableCell>
                  <TableCell className="text-right">{order.quantity}</TableCell>
                  <TableCell className="text-right font-medium">
                    {order.total}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={status.className}>
                      {status.label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {order.date}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>Track Order</DropdownMenuItem>
                        <DropdownMenuItem>Download Invoice</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
