"use client"

import Link from "next/link"
import {
  ArrowLeft,
  Truck,
  Package,
  FileText,
  Download,
  MapPin,
  ExternalLink,
  CheckCircle2,
  Clock,
  Calendar,
} from "lucide-react"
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

interface ShipmentDetailProps {
  shipmentId: string
}

// Mock shipment data
const shipmentsData: Record<string, {
  id: string
  number: string
  orderId: string
  orderNumber: string
  status: "in_transit" | "scheduled" | "delivered"
  carrier: string
  carrierService: string
  trackingNumber: string
  units: number
  lineCount: number
  shippedDate: string
  eta: string
  description?: string
  shipTo: {
    company: string
    street: string
    city: string
    state: string
    zip: string
    attn: string
  }
  contents: {
    line: number
    description: string
    qty: number
    note?: string
  }[]
  documents: {
    name: string
    type: string
    isNew?: boolean
  }[]
  trackingEvents: {
    date: string
    time: string
    location: string
    status: string
    isCurrent?: boolean
  }[]
}> = {
  "1": {
    id: "1",
    number: "#1",
    orderId: "SO-0845",
    orderNumber: "SO-0845",
    status: "in_transit",
    carrier: "FedEx Freight",
    carrierService: "FedEx Freight Priority",
    trackingNumber: "7741 2208 9043",
    units: 132,
    lineCount: 4,
    shippedDate: "Fri, May 8, 2026",
    eta: "Tue, May 19, 2026",
    shipTo: {
      company: "Crestline Industrial",
      street: "1840 Industrial Pkwy",
      city: "Houston",
      state: "TX",
      zip: "77032",
      attn: "receiving",
    },
    contents: [
      { line: 1, description: '3" SCH40 PVC pipe', qty: 50 },
      { line: 2, description: '4" SCH40 PVC pipe', qty: 40 },
      { line: 3, description: '4" Custom welded fitting', qty: 12, note: "12 of 20" },
      { line: 5, description: "Pipe support brackets", qty: 30 },
    ],
    documents: [
      { name: "Packing list", type: "PDF", isNew: true },
      { name: "Bill of lading", type: "PDF", isNew: true },
    ],
    trackingEvents: [
      { date: "May 12, 2026", time: "2:45 PM", location: "Dallas, TX", status: "In transit to destination", isCurrent: true },
      { date: "May 11, 2026", time: "8:30 AM", location: "Oklahoma City, OK", status: "Departed facility" },
      { date: "May 10, 2026", time: "6:15 PM", location: "Oklahoma City, OK", status: "Arrived at facility" },
      { date: "May 9, 2026", time: "10:00 AM", location: "Tulsa, OK", status: "In transit" },
      { date: "May 8, 2026", time: "3:30 PM", location: "Tulsa, OK", status: "Picked up" },
      { date: "May 8, 2026", time: "9:00 AM", location: "Tulsa, OK", status: "Shipment created" },
    ],
  },
  "2": {
    id: "2",
    number: "#2",
    orderId: "SO-0845",
    orderNumber: "SO-0845",
    status: "scheduled",
    carrier: "Carrier TBD",
    carrierService: "",
    trackingNumber: "",
    units: 14,
    lineCount: 2,
    shippedDate: "",
    eta: "~ May 27, 2026",
    description: "Awaiting fabrication",
    shipTo: {
      company: "Crestline Industrial",
      street: "1840 Industrial Pkwy",
      city: "Houston",
      state: "TX",
      zip: "77032",
      attn: "receiving",
    },
    contents: [
      { line: 3, description: '4" Custom welded fitting', qty: 8, note: "remaining" },
      { line: 4, description: '6" Custom flange assembly', qty: 6 },
    ],
    documents: [],
    trackingEvents: [],
  },
}

function getStatusBadge(status: string) {
  switch (status) {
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

export function ShipmentDetail({ shipmentId }: ShipmentDetailProps) {
  const shipment = shipmentsData[shipmentId]

  if (!shipment) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p className="text-muted-foreground">Shipment not found</p>
        <Link href="/" className="text-brand-blue hover:underline mt-2">
          Back to orders
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link 
          href={`/orders/${shipment.orderId}`}
          className="inline-flex items-center gap-1 text-sm text-brand-blue hover:underline mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Order {shipment.orderNumber}
        </Link>
        
        <div className="flex items-center gap-3 mb-1">
          <h1 className="text-2xl font-semibold text-foreground">Shipment {shipment.number}</h1>
          {getStatusBadge(shipment.status)}
        </div>
        <p className="text-muted-foreground">
          {shipment.carrier} · {shipment.units} units across {shipment.lineCount} lines
        </p>
      </div>

      {/* Status Banner */}
      {shipment.status === "in_transit" && (
        <div className="flex items-center justify-between p-4 rounded-lg bg-brand-navy text-white">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-brand-orange flex items-center justify-center">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-300 uppercase tracking-wider font-medium">Estimated Arrival</p>
              <p className="font-medium">{shipment.eta}</p>
            </div>
          </div>
          {shipment.trackingNumber && (
            <Button 
              variant="ghost" 
              className="text-white hover:bg-white/10 gap-2"
              onClick={() => window.open(`https://www.fedex.com/tracking?tracknumbers=${shipment.trackingNumber.replace(/\s/g, '')}`, '_blank')}
            >
              Track on {shipment.carrier} <ExternalLink className="h-4 w-4" />
            </Button>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipment Details */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Shipment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Carrier</p>
                  <p className="font-medium text-foreground">{shipment.carrierService || shipment.carrier}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Tracking #</p>
                  {shipment.trackingNumber ? (
                    <a 
                      href={`https://www.fedex.com/tracking?tracknumbers=${shipment.trackingNumber.replace(/\s/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-brand-blue hover:underline flex items-center gap-1"
                    >
                      {shipment.trackingNumber} <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <p className="text-muted-foreground">Pending</p>
                  )}
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Shipped</p>
                  <p className="font-medium text-foreground">{shipment.shippedDate || "Not yet shipped"}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">ETA</p>
                  <p className="font-medium text-foreground">{shipment.eta}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tracking Timeline */}
          {shipment.trackingEvents.length > 0 && (
            <Card className="border-0 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  Tracking History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {shipment.trackingEvents.map((event, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`h-3 w-3 rounded-full ${event.isCurrent ? 'bg-brand-orange' : 'bg-muted-foreground/30'}`} />
                        {index < shipment.trackingEvents.length - 1 && (
                          <div className="w-0.5 h-full bg-muted-foreground/20 my-1" />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center justify-between">
                          <p className={`font-medium ${event.isCurrent ? 'text-foreground' : 'text-muted-foreground'}`}>
                            {event.status}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {event.date} at {event.time}
                          </p>
                        </div>
                        <p className="text-sm text-muted-foreground">{event.location}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Contents */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Contents
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent border-b">
                    <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider w-16">Line</TableHead>
                    <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Description</TableHead>
                    <TableHead className="text-xs font-medium text-muted-foreground uppercase tracking-wider text-right w-24">Qty</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {shipment.contents.map((item, idx) => (
                    <TableRow key={idx} className="hover:bg-muted/50">
                      <TableCell className="text-muted-foreground">{item.line}</TableCell>
                      <TableCell className="text-foreground">
                        {item.description}
                        {item.note && (
                          <span className="text-brand-orange ml-1">({item.note})</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right font-medium">{item.qty}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Ship To */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Ship To
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground">{shipment.shipTo.company}</p>
                  <p className="text-sm text-muted-foreground">{shipment.shipTo.street}</p>
                  <p className="text-sm text-muted-foreground">
                    {shipment.shipTo.city}, {shipment.shipTo.state} {shipment.shipTo.zip}
                  </p>
                  <p className="text-sm text-muted-foreground">Attn: {shipment.shipTo.attn}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Documents */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Documents
              </CardTitle>
            </CardHeader>
            <CardContent>
              {shipment.documents.length > 0 ? (
                <div className="space-y-2">
                  {shipment.documents.map((doc, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded bg-red-100 flex items-center justify-center">
                          <FileText className="h-4 w-4 text-red-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">{doc.type}</p>
                        </div>
                        {doc.isNew && (
                          <Badge className="bg-brand-orange/10 text-brand-orange border-brand-orange/20 text-xs">
                            New
                          </Badge>
                        )}
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6">
                  <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">Documents will be available once shipment is dispatched</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Related Order */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Related Order
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Link 
                href={`/orders/${shipment.orderId}`}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded bg-brand-blue/10 flex items-center justify-center">
                    <Package className="h-4 w-4 text-brand-blue" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Order {shipment.orderNumber}</p>
                    <p className="text-xs text-muted-foreground">View order details</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-brand-blue" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
