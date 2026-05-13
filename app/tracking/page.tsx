"use client"

import { AppSidebar } from "@/components/portal/app-sidebar"
import { TopNavigation } from "@/components/portal/top-navigation"
import { OrderFulfillmentStepper } from "@/components/portal/order-fulfillment-stepper"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Package, Truck, MapPin } from "lucide-react"

const shipments = [
  {
    id: "SHP-2024-001",
    order: "ORD-2024-001",
    carrier: "FedEx",
    status: "In Transit",
    eta: "May 15, 2026",
    origin: "Los Angeles, CA",
    destination: "New York, NY",
    step: 2,
  },
  {
    id: "SHP-2024-002",
    order: "ORD-2024-003",
    carrier: "UPS",
    status: "Out for Delivery",
    eta: "May 13, 2026",
    origin: "Chicago, IL",
    destination: "Miami, FL",
    step: 3,
  },
  {
    id: "SHP-2024-003",
    order: "ORD-2024-004",
    carrier: "DHL",
    status: "Processing",
    eta: "May 18, 2026",
    origin: "Seattle, WA",
    destination: "Denver, CO",
    step: 1,
  },
]

export default function TrackingPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <div className="flex-1 flex flex-col ml-64">
        <TopNavigation />
        <main className="flex-1 p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-foreground">Tracking</h1>
            <p className="text-muted-foreground">Track your shipments in real-time</p>
          </div>

          {/* Quick Track */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg">Quick Track</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Enter tracking number..."
                    className="pl-9"
                  />
                </div>
                <Button className="bg-brand-blue hover:bg-brand-blue/90">
                  Track
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Active Shipments */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-foreground">Active Shipments</h2>
            {shipments.map((shipment) => (
              <Card key={shipment.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Shipment Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <Package className="h-5 w-5 text-brand-blue" />
                        <span className="font-semibold text-foreground">{shipment.id}</span>
                        <Badge 
                          variant="secondary"
                          className={
                            shipment.status === "In Transit"
                              ? "bg-brand-blue/10 text-brand-blue"
                              : shipment.status === "Out for Delivery"
                              ? "bg-brand-orange/10 text-brand-orange"
                              : "bg-muted text-muted-foreground"
                          }
                        >
                          {shipment.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Order:</span>{" "}
                          <span className="text-foreground">{shipment.order}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Carrier:</span>{" "}
                          <span className="text-foreground">{shipment.carrier}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          <span className="text-muted-foreground">From:</span>{" "}
                          <span className="text-foreground">{shipment.origin}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Truck className="h-3 w-3 text-muted-foreground" />
                          <span className="text-muted-foreground">To:</span>{" "}
                          <span className="text-foreground">{shipment.destination}</span>
                        </div>
                      </div>
                      <p className="text-sm mt-2">
                        <span className="text-muted-foreground">ETA:</span>{" "}
                        <span className="font-medium text-brand-blue">{shipment.eta}</span>
                      </p>
                    </div>
                    
                    {/* Mini Stepper */}
                    <div className="lg:w-80">
                      <OrderFulfillmentStepper currentStep={shipment.step} compact />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
