"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Package,
  Truck,
  FileText,
  Download,
  MapPin,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  ClipboardList,
  StickyNote,
  CircleCheck,
  Settings,
  PackageCheck,
  TruckIcon,
  DollarSign,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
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

// Mock order data based on the mockups
const orderData = {
  id: "SO-0845",
  poNumber: "PO-23488",
  projectName: "Crestline pipeline phase 2",
  orderDate: "Apr 28, 2026",
  status: "partially_shipped" as const,
  
  // Order milestones for progress stepper (4 standard steps)
  milestones: [
    { step: "Order Placed", date: "Apr 28, 2026", completed: true },
    { step: "Processing", date: "Apr 29, 2026", completed: true },
    { step: "Shipped", date: "May 8, 2026", completed: true, current: true },
    { step: "Delivered", date: "Est. May 19, 2026", completed: false },
  ],
  
  // Ship To address
  shipTo: {
    company: "Crestline Industrial",
    street: "1840 Industrial Pkwy",
    city: "Houston",
    state: "TX",
    zip: "77032",
    attn: "receiving",
    contactName: "Mike Johnson",
    contactPhone: "(713) 555-0142",
  },
  
  // Line items with shipment info and pricing
  lineItems: [
    {
      id: 1,
      description: '3" SCH40 PVC pipe',
      sku: "PVC-3-SCH40",
      qtyOrdered: 50,
      qtyShipped: 50,
      unitPrice: 12.50,
      extendedPrice: 625.00,
      uom: "ft",
      status: "shipped" as const,
      shipments: [{ id: "S1", qty: 50 }],
    },
    {
      id: 2,
      description: '4" SCH40 PVC pipe',
      sku: "PVC-4-SCH40",
      qtyOrdered: 40,
      qtyShipped: 40,
      unitPrice: 18.75,
      extendedPrice: 750.00,
      uom: "ft",
      status: "shipped" as const,
      shipments: [{ id: "S1", qty: 40 }],
    },
    {
      id: 3,
      description: '4" Custom welded fitting',
      sku: "CWF-4-CUST",
      qtyOrdered: 20,
      qtyShipped: 12,
      unitPrice: 85.00,
      extendedPrice: 1700.00,
      uom: "ea",
      status: "partially_shipped" as const,
      shipments: [{ id: "S1", qty: 12 }, { id: "S2", qty: 8 }],
    },
    {
      id: 4,
      description: '6" Custom flange assembly',
      sku: "CFA-6-CUST",
      qtyOrdered: 6,
      qtyShipped: 0,
      unitPrice: 145.00,
      extendedPrice: 870.00,
      uom: "ea",
      status: "processing" as const,
      shipments: [],
    },
    {
      id: 5,
      description: "Pipe support brackets",
      sku: "PSB-STD-100",
      qtyOrdered: 30,
      qtyShipped: 30,
      unitPrice: 21.50,
      extendedPrice: 645.00,
      uom: "ea",
      status: "shipped" as const,
      shipments: [{ id: "S1", qty: 30 }],
    },
  ],

  // Order totals
  orderTotals: {
    subtotal: 4590.00,
    shipping: 0.00,
    tax: 340.00,
    total: 4930.00,
  },
  
  // Shipments
  shipments: [
    {
      id: "1",
      number: "#1",
      status: "in_transit" as const,
      carrier: "FedEx Freight",
      carrierService: "FedEx Freight Priority",
      trackingNumber: "7741 2208 9043",
      units: 132,
      lineCount: 4,
      shippedDate: "Fri, May 8, 2026",
      eta: "Tue, May 19, 2026",
      contents: [
        { line: 1, description: '3" SCH40 PVC pipe', qty: 50, uom: "ft" },
        { line: 2, description: '4" SCH40 PVC pipe', qty: 40, uom: "ft" },
        { line: 3, description: '4" Custom welded fitting', qty: 12, uom: "ea", note: "12 of 20" },
        { line: 5, description: "Pipe support brackets", qty: 30, uom: "ea" },
      ],
      documents: [
        { name: "Packing list", type: "PDF" },
        { name: "Bill of lading", type: "PDF" },
      ],
      trackingUrl: "https://www.fedex.com/fedextrack/?trknbr=774122089043",
    },
    {
      id: "2",
      number: "#2",
      status: "scheduled" as const,
      carrier: "Carrier TBD",
      carrierService: "",
      trackingNumber: "",
      units: 14,
      lineCount: 2,
      shippedDate: "",
      eta: "~ May 27",
      description: "Awaiting fabrication",
      contents: [
        { line: 3, description: '4" Custom welded fitting', qty: 8, uom: "ea", note: "remaining" },
        { line: 4, description: '6" Custom flange assembly', qty: 6, uom: "ea" },
      ],
      documents: [],
      trackingUrl: "",
    },
  ],
  
  // Documents
  documents: [
    { name: "Bill of lading", type: "PDF", isNew: true },
    { name: "Shop drawing rev 3", type: "PDF", isNew: false },
    { name: "Purchase order", type: "PDF", isNew: false },
  ],
  
  // Fulfillment summary
  fulfillment: {
    totalLines: 5,
    fullyShippedLines: 3,
    totalUnits: 146,
    shippedUnits: 132,
    partiallyShippedUnits: 8,
    processingUnits: 6,
  },
}

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "line-items", label: "Line Items", count: 5 },
  { id: "shipments", label: "Shipments", count: 2 },
  { id: "documents", label: "Documents", count: 3, hasNew: true },
]

function getStatusBadge(status: string) {
  switch (status) {
    case "shipped":
      return <Badge className="bg-brand-blue/10 text-brand-blue border-brand-blue/20">Shipped</Badge>
    case "partially_shipped":
      return <Badge className="bg-brand-orange/10 text-brand-orange border-brand-orange/20">Partially shipped</Badge>
    case "processing":
      return <Badge className="bg-brand-orange/10 text-brand-orange border-brand-orange/20">Processing</Badge>
    case "in_transit":
      return <Badge className="bg-brand-orange/10 text-brand-orange border-brand-orange/20">In transit</Badge>
    case "scheduled":
      return <Badge className="bg-muted text-muted-foreground border-border">Scheduled</Badge>
    case "delivered":
      return <Badge className="bg-brand-teal/10 text-brand-teal border-brand-teal/20">Delivered</Badge>
    default:
      return null
  }
}

function ShipmentBadge({ 
  shipmentId, 
  qty, 
  onNavigateToShipment 
}: { 
  shipmentId: string
  qty: number
  onNavigateToShipment: (shipmentId: string) => void 
}) {
  return (
    <button 
      onClick={() => onNavigateToShipment(shipmentId)}
      className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium font-mono bg-slate-100 text-slate-700 border border-slate-200 hover:bg-brand-blue/10 hover:text-brand-blue hover:border-brand-blue/20 transition-colors"
    >
      <Truck className="h-3 w-3 mr-1" />
      {shipmentId}-{qty}
    </button>
  )
}

function OverviewTab({ 
  onNavigateToShipments, 
  onNavigateToLineItems,
  onNavigateToDocuments 
}: { 
  onNavigateToShipments: () => void
  onNavigateToLineItems: () => void
  onNavigateToDocuments: () => void
}) {
  // Calculate line item summary
  const fullyShipped = orderData.lineItems.filter(i => i.status === "shipped").length
  const partiallyShipped = orderData.lineItems.filter(i => i.status === "partially_shipped").length
  const processing = orderData.lineItems.filter(i => i.status === "processing").length

  // Icons for each milestone step (4 steps)
  const stepIcons = [ClipboardList, Settings, Truck, PackageCheck]
  
  return (
    <div className="space-y-6">
      {/* Order Fulfillment Progress - Full Width */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <CircleCheck className="h-5 w-5 text-brand-blue" />
            <CardTitle className="text-lg font-semibold text-foreground">
              Order Fulfillment Progress
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-start justify-between">
            {orderData.milestones.map((milestone, index) => {
              const Icon = stepIcons[index]
              const isLast = index === orderData.milestones.length - 1
              const showPartialBadge = milestone.current && orderData.status === "partially_shipped"
              return (
                <div key={milestone.step} className="flex-1 flex flex-col items-center relative">
                  {/* Connector line */}
                  {!isLast && (
                    <div 
                      className={cn(
                        "absolute top-5 left-[calc(50%+20px)] right-0 h-0.5",
                        milestone.completed ? "bg-brand-blue" : "bg-muted"
                      )}
                      style={{ width: 'calc(100% - 40px)' }}
                    />
                  )}
                  {/* Status badge above current step */}
                  {showPartialBadge && (
                    <Badge className="absolute -top-6 bg-brand-orange/10 text-brand-orange border-brand-orange/20 text-xs">
                      Partially shipped
                    </Badge>
                  )}
                  {/* Icon circle */}
                  <div className={cn(
                    "h-10 w-10 rounded-full flex items-center justify-center z-10",
                    milestone.current 
                      ? "bg-brand-orange text-white" 
                      : milestone.completed 
                        ? "bg-brand-blue text-white" 
                        : "bg-muted text-muted-foreground"
                  )}>
                    <Icon className="h-5 w-5" />
                  </div>
                  {/* Label */}
                  <p className={cn(
                    "text-sm font-medium mt-2 text-center",
                    milestone.current ? "text-brand-orange" : milestone.completed ? "text-foreground" : "text-muted-foreground"
                  )}>
                    {milestone.step}
                  </p>
                  {/* Date */}
                  <p className="text-xs text-muted-foreground mt-0.5 h-4">
                    {milestone.date || ""}
                  </p>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Line Items Progress */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-brand-blue" />
                  <CardTitle className="text-lg font-semibold text-foreground">
                    Line Items
                  </CardTitle>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={onNavigateToLineItems}
                  className="text-brand-blue hover:text-brand-blue hover:bg-brand-blue/5 -mr-2"
                >
                  View all
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-3xl font-semibold text-foreground">
                  {fullyShipped}
                  <span className="text-lg font-normal text-muted-foreground ml-1">
                    of {orderData.lineItems.length} lines shipped
                  </span>
                </p>
              </div>
              
              {/* Progress Bar */}
              <div className="h-3 rounded-full bg-muted overflow-hidden flex">
                <div 
                  className="bg-brand-blue transition-all" 
                  style={{ width: `${(fullyShipped / orderData.lineItems.length) * 100}%` }}
                />
                <div 
                  className="bg-brand-orange transition-all" 
                  style={{ width: `${(partiallyShipped / orderData.lineItems.length) * 100}%` }}
                />
              </div>
              
              {/* Legend */}
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-blue" />
                  <span className="text-muted-foreground">Shipped {fullyShipped}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-orange" />
                  <span className="text-muted-foreground">Partial {partiallyShipped}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
                  <span className="text-muted-foreground">Processing {processing}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Total */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-brand-blue" />
                  <CardTitle className="text-lg font-semibold text-foreground">
                    Order Total
                  </CardTitle>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={onNavigateToLineItems}
                  className="text-brand-blue hover:text-brand-blue hover:bg-brand-blue/5 -mr-2"
                >
                  View line items
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-semibold text-foreground font-mono">
                  ${orderData.orderTotals.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
                <span className="text-sm text-muted-foreground">
                  {orderData.lineItems.length} items
                </span>
              </div>
              <div className="mt-3 pt-3 border-t space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-mono">${orderData.orderTotals.subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-mono">${orderData.orderTotals.shipping.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="font-mono">${orderData.orderTotals.tax.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Shipments */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Truck className="h-5 w-5 text-brand-blue" />
                  <CardTitle className="text-lg font-semibold text-foreground">
                    Shipments
                  </CardTitle>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={onNavigateToShipments}
                  className="text-brand-blue hover:text-brand-blue hover:bg-brand-blue/5 -mr-2"
                >
                  View all
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {orderData.shipments.map((shipment) => (
                <div 
                  key={shipment.id} 
                  className="flex items-center justify-between py-2 cursor-pointer hover:bg-muted/50 rounded px-2 -mx-2 transition-colors"
                  onClick={onNavigateToShipments}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "h-8 w-8 rounded-full flex items-center justify-center shrink-0",
                      shipment.status === "in_transit" ? "bg-brand-orange/10" : "bg-muted"
                    )}>
                      {shipment.status === "in_transit" ? (
                        <Truck className="h-4 w-4 text-brand-orange" />
                      ) : (
                        <Clock className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-foreground text-sm">Shipment <span className="font-mono">{shipment.number}</span></p>
                        {getStatusBadge(shipment.status)}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {shipment.carrier} · ETA {shipment.eta}
                      </p>
                    </div>
                  </div>
                  {shipment.trackingNumber && shipment.trackingUrl && (
                    <a 
                      href={shipment.trackingUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-sm text-brand-blue hover:underline font-medium flex items-center gap-1"
                    >
                      Track <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Order Details */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <ClipboardList className="h-5 w-5 text-brand-blue" />
                <CardTitle className="text-lg font-semibold text-foreground">
                  Order Details
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Order Info */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Customer PO</p>
                  <p className="font-medium font-mono text-foreground">{orderData.poNumber}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Order Date</p>
                  <p className="font-medium text-foreground">{orderData.orderDate}</p>
                </div>
              </div>
              
              <div className="text-sm">
                <p className="text-muted-foreground">Project / Job</p>
                <p className="font-medium text-foreground">{orderData.projectName}</p>
              </div>

              <div className="border-t pt-4">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Ship To</p>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                  <div className="text-sm">
                    <p className="font-medium text-foreground">{orderData.shipTo.company}</p>
                    <p className="text-muted-foreground">{orderData.shipTo.street}</p>
                    <p className="text-muted-foreground">
                      {orderData.shipTo.city}, {orderData.shipTo.state} {orderData.shipTo.zip}
                    </p>
                    <p className="text-muted-foreground">Attn: {orderData.shipTo.attn}</p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Order Notes</p>
                <div className="text-sm">
                  <p className="font-medium text-foreground">{orderData.shipTo.contactName}</p>
                  <p className="text-muted-foreground font-mono">{orderData.shipTo.contactPhone}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Documents */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-brand-blue" />
                  <CardTitle className="text-lg font-semibold text-foreground">
                    Documents
                  </CardTitle>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={onNavigateToDocuments}
                  className="text-brand-blue hover:text-brand-blue hover:bg-brand-blue/5 -mr-2"
                >
                  View all
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {orderData.documents.slice(0, 3).map((doc, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-2 group cursor-pointer hover:bg-muted/50 rounded px-2 -mx-2"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded bg-red-100 flex items-center justify-center text-xs font-medium text-red-600">
                      PDF
                    </div>
                    <span className="text-sm font-medium text-foreground">{doc.name}</span>
                    {doc.isNew && (
                      <Badge className="bg-brand-orange/10 text-brand-orange border-brand-orange/20 text-xs">
                        New
                      </Badge>
                    )}
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function LineItemsTab({ onNavigateToShipment }: { onNavigateToShipment: (shipmentId: string) => void }) {
  return (
    <Card className="border-0 shadow-sm">
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-b">
              <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider w-12">
                #
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Description
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider w-28">
                SKU
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider w-20 text-right">
                Qty
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider w-24 text-right">
                Unit Price
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider w-28 text-right">
                Extended
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider w-32">
                Status
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Shipments
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orderData.lineItems.map((item) => (
              <TableRow key={item.id} className="hover:bg-muted/50">
                <TableCell className="text-muted-foreground font-mono">{item.id}</TableCell>
                <TableCell className="font-medium text-foreground">{item.description}</TableCell>
                <TableCell className="text-muted-foreground font-mono text-xs">{item.sku}</TableCell>
                <TableCell className="text-muted-foreground font-mono text-right">
                  {item.qtyOrdered} {item.uom}
                </TableCell>
                <TableCell className="text-muted-foreground font-mono text-right">
                  ${item.unitPrice.toFixed(2)}
                </TableCell>
                <TableCell className="font-medium font-mono text-right">
                  ${item.extendedPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </TableCell>
                <TableCell>{getStatusBadge(item.status)}</TableCell>
                <TableCell>
                  {item.shipments.length > 0 ? (
                    <div className="flex flex-wrap gap-1">
                      {item.shipments.map((s, idx) => (
                        <ShipmentBadge 
                          key={idx} 
                          shipmentId={s.id} 
                          qty={s.qty} 
                          onNavigateToShipment={onNavigateToShipment} 
                        />
                      ))}
                    </div>
                  ) : (
                    <span className="text-sm text-muted-foreground">Not yet scheduled</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        {/* Order Totals */}
        <div className="border-t p-4">
          <div className="flex justify-end">
            <div className="w-64 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-mono">${orderData.orderTotals.subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-mono">${orderData.orderTotals.shipping.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax</span>
                <span className="font-mono">${orderData.orderTotals.tax.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-base font-semibold pt-2 border-t">
                <span>Total</span>
                <span className="font-mono text-brand-blue">${orderData.orderTotals.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function ShipmentCard({ shipment, defaultExpanded = false }: { shipment: typeof orderData.shipments[0], defaultExpanded?: boolean }) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded)
  
  return (
    <Card 
      className={cn(
        "border-0 shadow-sm overflow-hidden cursor-pointer transition-colors",
        !isExpanded && "hover:bg-muted/30"
      )}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* Icon */}
          <div className={cn(
            "h-10 w-10 rounded-full flex items-center justify-center shrink-0",
            shipment.status === "in_transit" ? "bg-brand-orange/10" : "bg-muted"
          )}>
            {shipment.status === "in_transit" ? (
              <Truck className="h-5 w-5 text-brand-orange" />
            ) : (
              <Clock className="h-5 w-5 text-muted-foreground" />
            )}
          </div>
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            {/* Top row: Shipment name + status + chevron */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-foreground">Shipment <span className="font-mono">{shipment.number}</span></p>
                {getStatusBadge(shipment.status)}
              </div>
              <ChevronDown className={cn(
                "h-5 w-5 text-muted-foreground transition-transform shrink-0",
                isExpanded && "rotate-180"
              )} />
            </div>
            
            {/* Bottom row: Carrier + dates + track link */}
            <div className="flex items-center gap-2 mt-1 text-sm flex-wrap">
              <span className="text-foreground font-medium">{shipment.carrier}</span>
              <span className="text-muted-foreground">·</span>
              {shipment.shippedDate && (
                <>
                  <span className="text-muted-foreground">Shipped {shipment.shippedDate}</span>
                  <span className="text-muted-foreground">·</span>
                </>
              )}
              <span className="text-foreground font-medium">ETA {shipment.eta}</span>
              {shipment.trackingNumber && shipment.trackingUrl && (
                <>
                  <span className="text-muted-foreground">·</span>
                  <a 
                    href={shipment.trackingUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 text-brand-blue hover:underline font-medium"
                  >
                    Track <ExternalLink className="h-3 w-3" />
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {isExpanded && (
        <div className="px-4 pb-4 border-t">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-4">
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Carrier</p>
              <p className="font-medium text-foreground">{shipment.carrierService || shipment.carrier}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Tracking #</p>
              {shipment.trackingNumber ? (
                <Link href="#" className="font-mono font-medium text-brand-blue hover:underline flex items-center gap-1">
                  {shipment.trackingNumber} <ExternalLink className="h-3 w-3" />
                </Link>
              ) : (
                <p className="text-muted-foreground">—</p>
              )}
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Shipped</p>
              <p className="font-medium text-foreground">{shipment.shippedDate || "—"}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">ETA</p>
              <p className="font-medium text-foreground">{shipment.eta}</p>
            </div>
          </div>
          
          {/* Contents Table */}
          <div className="mt-4">
            <div className="flex items-center gap-2 mb-3">
              <Package className="h-4 w-4 text-brand-blue" />
              <p className="text-sm font-semibold text-foreground">Contents</p>
            </div>
            <div className="max-w-xl">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="text-xs font-medium text-muted-foreground w-12">Line</TableHead>
                    <TableHead className="text-xs font-medium text-muted-foreground">Description</TableHead>
                    <TableHead className="text-xs font-medium text-muted-foreground text-right w-20">Qty</TableHead>
                    <TableHead className="text-xs font-medium text-muted-foreground w-12">UoM</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {shipment.contents.map((item, idx) => (
                    <TableRow key={idx} className="hover:bg-transparent">
                      <TableCell className="text-muted-foreground font-mono">{item.line}</TableCell>
                      <TableCell className="text-foreground">
                        {item.description}
                        {item.note && (
                          <span className="text-brand-orange ml-1">({item.note})</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right font-medium font-mono">{item.qty}</TableCell>
                      <TableCell className="text-muted-foreground">{item.uom}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
          
          {/* Documents Section */}
          {shipment.documents && shipment.documents.length > 0 && (
            <div className="mt-6 pt-4 border-t">
              <div className="flex items-center gap-2 mb-3">
                <FileText className="h-4 w-4 text-brand-blue" />
                <p className="text-sm font-semibold text-foreground">Documents</p>
              </div>
              <div className="space-y-2">
                {shipment.documents.map((doc, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded bg-red-100 flex items-center justify-center">
                        <FileText className="h-4 w-4 text-red-600" />
                      </div>
                      <span className="text-sm font-medium text-foreground">{doc.name}</span>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {shipment.trackingNumber && shipment.trackingUrl && (
            <div className="mt-4 flex justify-end">
              <a href={shipment.trackingUrl} target="_blank" rel="noopener noreferrer">
                <Button className="bg-brand-blue hover:bg-brand-blue/90 gap-2">
                  <Truck className="h-4 w-4" />
                  Track shipment
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </a>
            </div>
          )}
        </div>
      )}
    </Card>
  )
}

function ShipmentsTab({ expandedShipmentId }: { expandedShipmentId: string | null }) {
  return (
    <div className="space-y-4">
      {orderData.shipments.map((shipment, index) => (
        <ShipmentCard 
          key={shipment.id} 
          shipment={shipment} 
          defaultExpanded={expandedShipmentId ? shipment.id === expandedShipmentId : index === 0} 
        />
      ))}
    </div>
  )
}

function DocumentsTab() {
  return (
    <Card className="border-0 shadow-sm">
      <CardContent className="p-6">
        <div className="space-y-2">
          {orderData.documents.map((doc, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 rounded-lg hover:bg-muted/50 transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded bg-red-100 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{doc.name}</p>
                  <p className="text-sm text-muted-foreground">{doc.type}</p>
                </div>
                {doc.isNew && (
                  <Badge className="bg-brand-orange/10 text-brand-orange border-brand-orange/20">New</Badge>
                )}
              </div>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export function OrderSummary({ orderId }: OrderSummaryProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [expandedShipmentId, setExpandedShipmentId] = useState<string | null>(null)

  const handleNavigateToShipments = () => {
    setActiveTab("shipments")
  }

  const handleNavigateToShipment = (shipmentId: string) => {
    // Convert "S1" to "1" format
    const normalizedId = shipmentId.replace("S", "")
    setExpandedShipmentId(normalizedId)
    setActiveTab("shipments")
  }

  const handleNavigateToLineItems = () => {
    setActiveTab("line-items")
  }

  const handleNavigateToDocuments = () => {
    setActiveTab("documents")
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link 
          href="/" 
          className="inline-flex items-center gap-1 text-sm text-brand-blue hover:underline mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to orders
        </Link>
        
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold text-foreground">
            Order <span className="font-mono">{orderData.id}</span>
          </h1>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <nav className="flex gap-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative py-3 text-sm font-medium transition-colors",
                activeTab === tab.id
                  ? "text-brand-blue"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span className="flex items-center gap-1.5">
                {tab.label}
                {tab.count !== undefined && (
                  <span className={cn(
                    "text-xs",
                    activeTab === tab.id ? "text-brand-blue" : "text-muted-foreground"
                  )}>
                    {tab.count}
                  </span>
                )}
                {tab.hasNew && (
                  <span className="text-xs text-brand-orange">new</span>
                )}
              </span>
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-blue" />
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === "overview" && (
          <OverviewTab 
            onNavigateToShipments={handleNavigateToShipments}
            onNavigateToLineItems={handleNavigateToLineItems}
            onNavigateToDocuments={handleNavigateToDocuments}
          />
        )}
        {activeTab === "line-items" && <LineItemsTab onNavigateToShipment={handleNavigateToShipment} />}
        {activeTab === "shipments" && <ShipmentsTab expandedShipmentId={expandedShipmentId} />}
        {activeTab === "documents" && <DocumentsTab />}
      </div>
    </div>
  )
}
