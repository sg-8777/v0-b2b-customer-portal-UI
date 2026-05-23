"use client"

import { useState } from "react"
import Link from "next/link"
import {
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
  Calendar,
  DollarSign,
  Briefcase,
  User,
  Check,
  Upload,
  X,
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
  activeTab: string
  onTabChange: (tab: string) => void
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
  className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold tabular-nums bg-slate-100 text-slate-700 border border-slate-200 hover:bg-brand-blue/10 hover:text-brand-blue hover:border-brand-blue/30 transition-colors cursor-pointer"
  aria-label={`View shipment ${shipmentId}`}
  >
  <Truck className="h-3 w-3 mr-1" />
  {shipmentId}-{qty}
    </button>
  )
}

function OverviewTab({ 
  onNavigateToShipments, 
  onNavigateToShipment,
  onNavigateToLineItems,
  onNavigateToDocuments 
}: { 
  onNavigateToShipments: () => void
  onNavigateToShipment: (shipmentId: string) => void
  onNavigateToLineItems: () => void
  onNavigateToDocuments: () => void
}) {
  // Calculate line item summary
  const fullyShipped = orderData.lineItems.filter(i => i.status === "shipped").length
  const partiallyShipped = orderData.lineItems.filter(i => i.status === "partially_shipped").length
  const processing = orderData.lineItems.filter(i => i.status === "processing").length

  // Icons for each milestone step (4 steps)
  const stepIcons = [ClipboardList, Settings, Truck, PackageCheck]

  // Get estimated delivery from last milestone
  const estDelivery = orderData.milestones.find(m => m.step === "Delivered")?.date?.replace("Est. ", "") || "TBD"
  
  return (
    <div className="space-y-6">
      {/* Top Order Summary Card - Horizontal with icon tiles */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center justify-between divide-x divide-border">
            {/* Customer PO */}
            <div className="flex items-center gap-3 flex-1 pr-6">
              <div className="h-10 w-10 rounded-lg bg-brand-blue/10 flex items-center justify-center shrink-0">
                <FileText className="h-5 w-5 text-brand-blue" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Customer PO</p>
                <p className="text-sm font-semibold text-foreground identifier">{orderData.poNumber}</p>
              </div>
            </div>
            
            {/* Order Date */}
            <div className="flex items-center gap-3 flex-1 px-6">
              <div className="h-10 w-10 rounded-lg bg-brand-blue/10 flex items-center justify-center shrink-0">
                <Calendar className="h-5 w-5 text-brand-blue" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Order Date</p>
                <p className="text-sm font-semibold text-foreground">{orderData.orderDate}</p>
              </div>
            </div>
            
            {/* Order Total */}
            <div className="flex items-center gap-3 flex-1 px-6">
              <div className="h-10 w-10 rounded-lg bg-brand-blue/10 flex items-center justify-center shrink-0">
                <DollarSign className="h-5 w-5 text-brand-blue" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Order Total</p>
                <p className="text-sm font-semibold text-foreground tabular-nums">${orderData.orderTotals.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
              </div>
            </div>
            
            {/* Project / Job */}
            <div className="flex items-center gap-3 flex-1 px-6">
              <div className="h-10 w-10 rounded-lg bg-brand-blue/10 flex items-center justify-center shrink-0">
                <Briefcase className="h-5 w-5 text-brand-blue" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Project / Job</p>
                <p className="text-sm font-semibold text-foreground">{orderData.projectName}</p>
              </div>
            </div>
            
            {/* Est. Delivery */}
            <div className="flex items-center gap-3 flex-1 pl-6">
              <div className="h-10 w-10 rounded-lg bg-brand-blue/10 flex items-center justify-center shrink-0">
                <Truck className="h-5 w-5 text-brand-blue" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Est. Delivery</p>
                <p className="text-sm font-semibold text-foreground">{estDelivery}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Order Fulfillment Progress - Full Width */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-0 pt-4">
          <CardTitle className="card-title text-foreground">
            Order fulfillment progress
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-2 pb-4">
          <div className="flex items-start justify-between">
            {orderData.milestones.map((milestone, index) => {
              const Icon = stepIcons[index]
              const isLast = index === orderData.milestones.length - 1
              const showPartialBadge = milestone.current && orderData.status === "partially_shipped"
              // Line should be blue only if the NEXT step is completed or current
              const nextMilestone = orderData.milestones[index + 1]
              const lineIsComplete = nextMilestone?.completed || nextMilestone?.current
              return (
                <div key={milestone.step} className="flex-1 flex flex-col items-center relative">
                  {/* Connector line */}
                  {!isLast && (
                    <div 
                      className={cn(
                        "absolute top-5 left-[calc(50%+20px)] right-0 h-0.5",
                        lineIsComplete ? "bg-brand-blue" : "bg-muted"
                      )}
                      style={{ width: 'calc(100% - 40px)' }}
                    />
                  )}
                  {/* Partially shipped badge - positioned above the current step */}
                  {showPartialBadge && (
                    <Badge className="absolute -top-6 bg-brand-orange/10 text-brand-orange border-brand-orange/20 text-xs">
                      Partially shipped
                    </Badge>
                  )}
                  {/* Icon circle */}
                  <div className="relative">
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
                    {/* Green checkmark for completed steps */}
                    {milestone.completed && !milestone.current && (
                      <div className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full bg-green-500 flex items-center justify-center border-2 border-white">
                        <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
                      </div>
                    )}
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

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Line Items Shipment Summary */}
          <Card 
            className="border-0 shadow-sm cursor-pointer hover:bg-muted/30 transition-colors"
            onClick={onNavigateToLineItems}
            role="button"
            aria-label="View line items"
          >
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-brand-blue" />
                  <CardTitle className="card-title text-foreground">
                    Line item status
                  </CardTitle>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={(e) => {
                    e.stopPropagation()
                    onNavigateToLineItems()
                  }}
                  className="text-brand-blue hover:text-brand-blue hover:bg-brand-blue/5 -mr-2"
                >
                  View line items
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

          {/* Shipments */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Truck className="h-5 w-5 text-brand-blue" />
                  <CardTitle className="card-title text-foreground">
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
            <CardContent className="space-y-1">
              {orderData.shipments.map((shipment) => (
                <div 
                  key={shipment.id} 
                  className="flex items-center justify-between py-3 px-3 -mx-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => onNavigateToShipment(shipment.id)}
                  role="button"
                  aria-label={`View shipment ${shipment.number} details`}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "h-9 w-9 rounded-full flex items-center justify-center shrink-0",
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
                        <p className="text-sm font-semibold text-foreground">Shipment <span className="identifier">{shipment.number}</span></p>
                        {getStatusBadge(shipment.status)}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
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
                    >
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="text-brand-blue border-brand-blue/30 hover:bg-brand-blue/5 hover:text-brand-blue gap-1.5"
                      >
                        Track shipment
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    </a>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Order Details - Ship To and Contact only */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-brand-blue" />
                <CardTitle className="card-title text-foreground">
                  Order details
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-8">
                {/* Ship To */}
                <div className="flex-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Ship To</p>
                  <div className="text-sm">
                    <p className="font-semibold text-foreground">{orderData.shipTo.company}</p>
                    <p className="text-muted-foreground">{orderData.shipTo.street}</p>
                    <p className="text-muted-foreground">
                      {orderData.shipTo.city}, {orderData.shipTo.state} {orderData.shipTo.zip}
                    </p>
                    <p className="text-muted-foreground">Attn: {orderData.shipTo.attn}</p>
                  </div>
                </div>

                {/* Order Notes / Contact */}
                <div className="flex-1 border-l pl-8">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Order Notes / Contact</p>
                  <div className="flex items-start gap-2">
                    <User className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                    <div className="text-sm">
                      <p className="font-semibold text-foreground">{orderData.shipTo.contactName}</p>
                      <p className="text-muted-foreground tabular-nums">{orderData.shipTo.contactPhone}</p>
                    </div>
                  </div>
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
                  <CardTitle className="card-title text-foreground">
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
            <CardContent className="space-y-1">
              {orderData.documents.slice(0, 3).map((doc, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-2.5 px-3 -mx-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => {
                    // In a real app, this would trigger a download
                    console.log(`Downloading: ${doc.name}`)
                  }}
                  role="button"
                  aria-label={`Download ${doc.name}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded bg-red-100 flex items-center justify-center text-xs font-medium text-red-600 shrink-0">
                      PDF
                    </div>
                    <span className="text-sm font-medium text-foreground">{doc.name}</span>
                    {doc.isNew && (
                      <Badge className="bg-brand-orange/10 text-brand-orange border-brand-orange/20 text-xs">
                        New
                      </Badge>
                    )}
                  </div>
                  <Download className="h-4 w-4 text-muted-foreground" />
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
    <Card className="border border-border shadow-sm">
      <CardContent className="p-0">
        {/* Card Header */}
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-base font-semibold text-foreground">Line items</h3>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <Table className="w-full table-fixed">
            <colgroup>
              <col className="w-[56px]" />
              <col className="w-[350px]" />
              <col className="w-[160px]" />
              <col className="w-[70px]" />
              <col className="w-[70px]" />
              <col className="w-[120px]" />
              <col className="w-[130px]" />
              <col className="w-[150px]" />
              <col className="w-[150px]" />
            </colgroup>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-b border-border">
                <TableHead className="table-header text-muted-foreground pl-6">
                  #
                </TableHead>
                <TableHead className="table-header text-muted-foreground">
                  Description
                </TableHead>
                <TableHead className="table-header text-muted-foreground">
                  SKU
                </TableHead>
                <TableHead className="table-header text-muted-foreground">
                  Qty
                </TableHead>
                <TableHead className="table-header text-muted-foreground">
                  UOM
                </TableHead>
                <TableHead className="table-header text-muted-foreground">
                  Unit Price
                </TableHead>
                <TableHead className="table-header text-muted-foreground">
                  Extended
                </TableHead>
                <TableHead className="table-header text-muted-foreground">
                  Status
                </TableHead>
                <TableHead className="table-header text-muted-foreground pr-6">
                  Shipments
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orderData.lineItems.map((item) => (
                <TableRow 
                  key={item.id} 
                  className="hover:bg-muted/40 transition-colors h-[72px]"
                >
                  <TableCell className="text-muted-foreground tabular-nums pl-6">{item.id}</TableCell>
                  <TableCell className="font-medium text-foreground">{item.description}</TableCell>
                  <TableCell className="text-sm identifier text-muted-foreground">{item.sku}</TableCell>
                  <TableCell className="text-muted-foreground tabular-nums">
                    {item.qtyOrdered}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {item.uom}
                  </TableCell>
                  <TableCell className="tabular-nums text-muted-foreground">
                    ${item.unitPrice.toFixed(2)}
                  </TableCell>
                  <TableCell className="tabular-nums font-medium text-foreground">
                    ${item.extendedPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell>{getStatusBadge(item.status)}</TableCell>
                  <TableCell className="pr-6">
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
                      <span className="text-sm text-muted-foreground">—</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}

function ShipmentCard({ shipment, defaultExpanded = false }: { shipment: typeof orderData.shipments[0], defaultExpanded?: boolean }) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded)
  
  const handleToggle = () => setIsExpanded(!isExpanded)
  
  return (
    <Card className="border border-border shadow-sm overflow-hidden">
      {/* Card Header - Always visible */}
      <div 
        className={cn(
          "p-4 cursor-pointer transition-colors",
          !isExpanded && "hover:bg-muted/30"
        )}
        onClick={handleToggle}
        role="button"
        aria-expanded={isExpanded}
        aria-label={`Shipment ${shipment.number}, ${isExpanded ? 'collapse' : 'expand'}`}
      >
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
            {/* Top row: Shipment name + status */}
            <div className="flex items-center gap-2">
              <p className="font-semibold text-foreground">Shipment <span className="identifier">{shipment.number}</span></p>
              {getStatusBadge(shipment.status)}
            </div>
            
            {/* Secondary line: Carrier + ETA only */}
            <p className="text-sm text-muted-foreground mt-1">
              {shipment.carrier || "Carrier TBD"} · ETA {shipment.eta}
            </p>
          </div>
          
          {/* Right side: Track button + Chevron */}
          <div className="flex items-center gap-2 shrink-0">
            {shipment.trackingNumber && shipment.trackingUrl && (
              <a 
                href={shipment.trackingUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-brand-blue border-brand-blue/30 hover:bg-brand-blue/5 hover:text-brand-blue gap-1.5"
                >
                  Track shipment
                  <ExternalLink className="h-3 w-3" />
                </Button>
              </a>
            )}
            <ChevronDown className={cn(
              "h-5 w-5 text-muted-foreground transition-transform",
              isExpanded && "rotate-180"
            )} />
          </div>
        </div>
      </div>
      
      {/* Expanded Content */}
      {isExpanded && (
        <div className="px-4 pb-4 border-t border-border">
          {/* Shipment Details Grid - only show fields with data */}
          <div className="flex flex-wrap gap-x-12 gap-y-4 py-4">
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Carrier</p>
              <p className="text-sm font-medium text-foreground">{shipment.carrierService || shipment.carrier || "Carrier TBD"}</p>
            </div>
            {shipment.trackingNumber && (
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Tracking #</p>
                <a 
                  href={shipment.trackingUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm identifier text-brand-blue hover:underline flex items-center gap-1"
                >
                  {shipment.trackingNumber} <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            )}
            {shipment.shippedDate && (
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Shipped</p>
                <p className="text-sm text-foreground tabular-nums">{shipment.shippedDate}</p>
              </div>
            )}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">ETA</p>
              <p className="text-sm text-foreground tabular-nums">{shipment.eta}</p>
            </div>
          </div>
          
          {/* Two-column layout: Contents + Documents */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6 pt-2">
            {/* Contents Table - Left column */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Package className="h-4 w-4 text-brand-blue" />
                <p className="text-sm font-semibold text-foreground">Contents</p>
              </div>
              <div className="border border-border rounded-lg overflow-hidden">
                <Table className="table-fixed w-full">
                  <colgroup>
                    <col className="w-[60px]" />
                    <col />
                    <col className="w-[60px]" />
                    <col className="w-[50px]" />
                  </colgroup>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-b border-border bg-muted/30">
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase pl-3">Line</TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase">Description</TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase">Qty</TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase pr-3">UOM</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {shipment.contents.map((item, idx) => (
                      <TableRow key={idx} className="hover:bg-muted/40 transition-colors h-[48px]">
                        <TableCell className="text-sm text-muted-foreground tabular-nums pl-3">{item.line}</TableCell>
                        <TableCell className="text-sm text-foreground">
                          {item.description}
                          {item.note && (
                            <span className="text-brand-orange ml-1">({item.note})</span>
                          )}
                        </TableCell>
                        <TableCell className="text-sm tabular-nums text-foreground">{item.qty}</TableCell>
                        <TableCell className="text-sm text-muted-foreground pr-3">{item.uom}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
            
            {/* Documents - Right column */}
            {shipment.documents && shipment.documents.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <FileText className="h-4 w-4 text-brand-blue" />
                  <p className="text-sm font-semibold text-foreground">Documents</p>
                </div>
                <div className="space-y-1">
                  {shipment.documents.map((doc, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation()
                        console.log(`Downloading: ${doc.name}`)
                      }}
                      role="button"
                      aria-label={`Download ${doc.name}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded bg-red-100 flex items-center justify-center text-xs font-medium text-red-600 shrink-0">
                          PDF
                        </div>
                        <span className="text-sm font-medium text-foreground">{doc.name}</span>
                      </div>
                      <Download className="h-4 w-4 text-muted-foreground" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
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
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [selectedDocType, setSelectedDocType] = useState("")
  const [selectedRelatedTo, setSelectedRelatedTo] = useState("")
  const [isDragging, setIsDragging] = useState(false)
  const [selectedFile, setSelectedFile] = useState<string | null>(null)

  // Documents data for the table
  const documentsData = [
    {
      name: "Bill of lading",
      type: "PDF",
      relatedTo: "Shipment #1",
      status: "New",
      date: "May 8, 2026",
      isNew: true,
    },
    {
      name: "Shop drawing rev 3",
      type: "PDF",
      relatedTo: "Order SO-0845",
      status: "Available",
      date: "Apr 29, 2026",
      isNew: false,
    },
    {
      name: "Purchase order",
      type: "PDF",
      relatedTo: "Customer PO-23488",
      status: "Available",
      date: "Apr 28, 2026",
      isNew: false,
    },
  ]

  const documentTypes = [
    "Purchase order",
    "Bill of lading",
    "Packing list",
    "Shop drawing",
    "Invoice",
    "Other",
  ]

  const relatedToOptions = [
    "Order SO-0845",
    "Shipment #1",
    "Shipment #2",
    "Customer PO-23488",
  ]

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    // Mock file selection
    setSelectedFile("uploaded-document.pdf")
  }

  const handleFileSelect = () => {
    // Mock file selection
    setSelectedFile("selected-document.pdf")
  }

  const handleUpload = () => {
    // Mock upload - just close modal
    setIsUploadModalOpen(false)
    setSelectedFile(null)
    setSelectedDocType("")
    setSelectedRelatedTo("")
  }

  const handleCancel = () => {
    setIsUploadModalOpen(false)
    setSelectedFile(null)
    setSelectedDocType("")
    setSelectedRelatedTo("")
  }

  return (
    <>
      <Card className="border border-border shadow-sm">
        <CardContent className="p-0">
          {/* Card Header */}
          <div className="px-6 py-4 border-b border-border">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-foreground">Documents</h3>
                <p className="text-sm text-muted-foreground mt-0.5">Order files, shipment documents, and customer documents</p>
              </div>
              <Button 
                onClick={() => setIsUploadModalOpen(true)}
                className="bg-brand-blue hover:bg-brand-blue/90 gap-2"
              >
                <Upload className="h-4 w-4" />
                Upload document
              </Button>
            </div>
          </div>

          {/* Documents Table */}
          <div className="overflow-x-auto">
            <Table className="w-full table-fixed">
              <colgroup>
                <col className="w-[280px]" />
                <col className="w-[80px]" />
                <col className="w-[180px]" />
                <col className="w-[100px]" />
                <col className="w-[120px]" />
                <col className="w-[100px]" />
              </colgroup>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-b border-border">
                  <TableHead className="table-header text-muted-foreground pl-6">Document</TableHead>
                  <TableHead className="table-header text-muted-foreground">Type</TableHead>
                  <TableHead className="table-header text-muted-foreground">Related to</TableHead>
                  <TableHead className="table-header text-muted-foreground">Status</TableHead>
                  <TableHead className="table-header text-muted-foreground">Date</TableHead>
                  <TableHead className="table-header text-muted-foreground pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {documentsData.map((doc, index) => (
                  <TableRow 
                    key={index} 
                    className="hover:bg-muted/40 transition-colors h-[72px] cursor-pointer"
                    onClick={() => console.log(`Opening preview for: ${doc.name}`)}
                  >
                    <TableCell className="pl-6">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded bg-red-100 flex items-center justify-center text-xs font-semibold text-red-600 shrink-0">
                          PDF
                        </div>
                        <span className="font-medium text-foreground">{doc.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{doc.type}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{doc.relatedTo}</TableCell>
                    <TableCell>
                      {doc.isNew ? (
                        <Badge className="bg-brand-orange/10 text-brand-orange border-brand-orange/20">New</Badge>
                      ) : (
                        <span className="text-sm text-muted-foreground">{doc.status}</span>
                      )}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground tabular-nums">{doc.date}</TableCell>
                    <TableCell className="pr-6">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        className="gap-1.5 text-muted-foreground hover:text-foreground"
                        onClick={(e) => {
                          e.stopPropagation()
                          console.log(`Downloading: ${doc.name}`)
                        }}
                      >
                        <Download className="h-4 w-4" />
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Upload Document Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50" 
            onClick={handleCancel}
          />
          
          {/* Modal */}
          <div className="relative bg-card rounded-lg shadow-xl w-full max-w-md mx-4 border border-border">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <h2 className="text-lg font-semibold text-foreground">Upload document</h2>
              <button 
                onClick={handleCancel}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="px-6 py-4 space-y-4">
              {/* Drag and Drop Area */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={cn(
                  "border-2 border-dashed rounded-lg p-8 text-center transition-colors",
                  isDragging ? "border-brand-blue bg-brand-blue/5" : "border-border",
                  selectedFile && "border-green-500 bg-green-50"
                )}
              >
                {selectedFile ? (
                  <div className="flex items-center justify-center gap-2">
                    <FileText className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-medium text-green-700">{selectedFile}</span>
                  </div>
                ) : (
                  <>
                    <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground mb-2">
                      Drag and drop your file here, or
                    </p>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={handleFileSelect}
                    >
                      Choose file
                    </Button>
                  </>
                )}
              </div>

              {/* Document Type Dropdown */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Document type
                </label>
                <select
                  value={selectedDocType}
                  onChange={(e) => setSelectedDocType(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
                >
                  <option value="">Select type...</option>
                  {documentTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Related To Dropdown */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Related to
                </label>
                <select
                  value={selectedRelatedTo}
                  onChange={(e) => setSelectedRelatedTo(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
                >
                  <option value="">Select...</option>
                  {relatedToOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border">
              <Button variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
              <Button 
                className="bg-brand-blue hover:bg-brand-blue/90"
                onClick={handleUpload}
                disabled={!selectedFile || !selectedDocType || !selectedRelatedTo}
              >
                Upload
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export function OrderSummary({ orderId, activeTab, onTabChange }: OrderSummaryProps) {
  const [expandedShipmentId, setExpandedShipmentId] = useState<string | null>(null)

  const handleNavigateToShipments = () => {
    onTabChange("shipments")
  }

  const handleNavigateToShipment = (shipmentId: string) => {
    // Convert "S1" to "1" format
    const normalizedId = shipmentId.replace("S", "")
    setExpandedShipmentId(normalizedId)
    onTabChange("shipments")
  }

  const handleNavigateToLineItems = () => {
    onTabChange("line-items")
  }

  const handleNavigateToDocuments = () => {
    onTabChange("documents")
  }

  return (
    <div>
      {/* Tab Content */}
      {activeTab === "overview" && (
        <OverviewTab 
          onNavigateToShipments={handleNavigateToShipments}
          onNavigateToShipment={handleNavigateToShipment}
          onNavigateToLineItems={handleNavigateToLineItems}
          onNavigateToDocuments={handleNavigateToDocuments}
        />
      )}
      {activeTab === "line-items" && <LineItemsTab onNavigateToShipment={handleNavigateToShipment} />}
      {activeTab === "shipments" && <ShipmentsTab expandedShipmentId={expandedShipmentId} />}
      {activeTab === "documents" && <DocumentsTab />}
    </div>
  )
}
