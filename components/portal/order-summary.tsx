"use client"

import Link from "next/link"
import {
  ArrowLeft,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  FileText,
  Download,
  Calendar,
  User,
  Building2,
  Phone,
  Mail,
  ClipboardList,
  Box,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface OrderSummaryProps {
  orderId: string
}

// Mock order data
const orderData = {
  id: "1",
  orderNumber: "ORD-2024-001",
  poNumber: "PO-45678",
  orderDate: "January 15, 2024",
  status: "shipped" as const,
  estimatedDelivery: "January 22, 2024",
  shippedDate: "January 17, 2024",
  trackingNumber: "1Z999AA10123456784",
  carrier: "UPS Ground",
  
  // Customer info
  customer: {
    name: "John Smith",
    email: "john.smith@acme.com",
    phone: "(555) 123-4567",
    company: "Acme Corporation",
  },
  
  // Shipping address
  shippingAddress: {
    name: "Acme Corporation",
    street: "123 Industrial Parkway",
    city: "Austin",
    state: "TX",
    zip: "78701",
    country: "United States",
  },
  
  // Billing address
  billingAddress: {
    name: "Acme Corporation",
    street: "123 Industrial Parkway",
    city: "Austin",
    state: "TX",
    zip: "78701",
    country: "United States",
  },
  
  // Order items
  items: [
    {
      id: "1",
      sku: "CC-PIPE-001",
      name: "Industrial Steel Pipe - 4 inch",
      quantity: 50,
      unitPrice: "$45.00",
      total: "$2,250.00",
    },
    {
      id: "2",
      sku: "CC-VALVE-002",
      name: "Ball Valve - Brass 2 inch",
      quantity: 25,
      unitPrice: "$32.00",
      total: "$800.00",
    },
    {
      id: "3",
      sku: "CC-FIT-003",
      name: "Elbow Fitting - 90° Steel",
      quantity: 100,
      unitPrice: "$8.50",
      total: "$850.00",
    },
    {
      id: "4",
      sku: "CC-SEAL-004",
      name: "Gasket Seal Kit - Industrial",
      quantity: 20,
      unitPrice: "$17.50",
      total: "$350.00",
    },
  ],
  
  // Order totals
  subtotal: "$4,250.00",
  shipping: "$0.00",
  tax: "$340.00",
  total: "$4,590.00",
  
  // Documents
  documents: [
    { name: "Invoice #INV-2024-001", type: "PDF" },
    { name: "Packing Slip", type: "PDF" },
    { name: "Certificate of Conformance", type: "PDF" },
  ],
}

const fulfillmentSteps = [
  {
    id: 1,
    title: "Order Placed",
    description: "January 15, 2024 at 2:34 PM",
    status: "completed" as const,
    icon: ClipboardList,
  },
  {
    id: 2,
    title: "Processing",
    description: "January 16, 2024",
    status: "completed" as const,
    icon: Package,
  },
  {
    id: 3,
    title: "Shipped",
    description: "January 17, 2024",
    status: "current" as const,
    icon: Truck,
  },
  {
    id: 4,
    title: "Delivered",
    description: "Est. January 22, 2024",
    status: "upcoming" as const,
    icon: CheckCircle2,
  },
]

export function OrderSummary({ orderId }: OrderSummaryProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-semibold text-foreground">
                {orderData.orderNumber}
              </h1>
              <Badge className="bg-brand-blue/10 text-brand-blue border-brand-blue/20 gap-1.5">
                <Truck className="h-3 w-3" />
                Shipped
              </Badge>
            </div>
            <p className="text-muted-foreground mt-1">
              PO: {orderData.poNumber} | Ordered on {orderData.orderDate}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <FileText className="h-4 w-4" />
            View Invoice
          </Button>
          <Button className="gap-2 bg-brand-blue hover:bg-brand-blue/90">
            <Truck className="h-4 w-4" />
            Track Shipment
          </Button>
        </div>
      </div>

      {/* Fulfillment Progress */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Box className="h-5 w-5 text-brand-blue" />
            Order Fulfillment Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            {fulfillmentSteps.map((step, index) => {
              const StepIcon = step.icon
              const isCompleted = step.status === "completed"
              const isCurrent = step.status === "current"
              const isUpcoming = step.status === "upcoming"
              
              return (
                <div key={step.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all",
                        isCompleted && "bg-brand-teal border-brand-teal text-white",
                        isCurrent && "bg-brand-blue border-brand-blue text-white",
                        isUpcoming && "bg-muted border-border text-muted-foreground"
                      )}
                    >
                      <StepIcon className="h-5 w-5" />
                    </div>
                    <div className="mt-3 text-center">
                      <p
                        className={cn(
                          "text-sm font-medium",
                          isCompleted || isCurrent ? "text-foreground" : "text-muted-foreground"
                        )}
                      >
                        {step.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  {index < fulfillmentSteps.length - 1 && (
                    <div
                      className={cn(
                        "flex-1 h-0.5 mx-4 mt-[-40px]",
                        isCompleted ? "bg-brand-teal" : "bg-border"
                      )}
                    />
                  )}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Items - Takes 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Package className="h-5 w-5 text-brand-blue" />
                Order Items
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Item
                    </TableHead>
                    <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      SKU
                    </TableHead>
                    <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider text-center">
                      Qty
                    </TableHead>
                    <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider text-right">
                      Unit Price
                    </TableHead>
                    <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider text-right">
                      Total
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orderData.items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium text-foreground">
                        {item.name}
                      </TableCell>
                      <TableCell className="text-muted-foreground font-mono text-sm">
                        {item.sku}
                      </TableCell>
                      <TableCell className="text-center text-muted-foreground">
                        {item.quantity}
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        {item.unitPrice}
                      </TableCell>
                      <TableCell className="text-right font-medium text-foreground">
                        {item.total}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {/* Order Totals */}
              <div className="mt-6 border-t pt-4">
                <div className="flex justify-end">
                  <div className="w-64 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="text-foreground">{orderData.subtotal}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-foreground">{orderData.shipping}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax</span>
                      <span className="text-foreground">{orderData.tax}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-base font-semibold">
                      <span className="text-foreground">Total</span>
                      <span className="text-brand-blue">{orderData.total}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Shipping Info */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Truck className="h-5 w-5 text-brand-blue" />
                Shipping Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                      Carrier & Tracking
                    </p>
                    <p className="font-medium text-foreground">{orderData.carrier}</p>
                    <p className="text-sm text-muted-foreground font-mono">
                      {orderData.trackingNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                      Estimated Delivery
                    </p>
                    <p className="font-medium text-foreground flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-brand-blue" />
                      {orderData.estimatedDelivery}
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                    Ship To
                  </p>
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">{orderData.shippingAddress.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {orderData.shippingAddress.street}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {orderData.shippingAddress.city}, {orderData.shippingAddress.state}{" "}
                        {orderData.shippingAddress.zip}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {orderData.shippingAddress.country}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Customer Info */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <User className="h-5 w-5 text-brand-blue" />
                Customer
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-brand-blue/10 flex items-center justify-center">
                  <User className="h-5 w-5 text-brand-blue" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{orderData.customer.name}</p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Building2 className="h-3 w-3" />
                    {orderData.customer.company}
                  </p>
                </div>
              </div>
              <Separator />
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{orderData.customer.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{orderData.customer.phone}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Documents */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <FileText className="h-5 w-5 text-brand-blue" />
                Documents
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {orderData.documents.map((doc, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded bg-red-100 flex items-center justify-center">
                      <FileText className="h-4 w-4 text-red-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">{doc.type}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Billing Address */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Building2 className="h-5 w-5 text-brand-blue" />
                Billing Address
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">{orderData.billingAddress.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {orderData.billingAddress.street}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {orderData.billingAddress.city}, {orderData.billingAddress.state}{" "}
                    {orderData.billingAddress.zip}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {orderData.billingAddress.country}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
