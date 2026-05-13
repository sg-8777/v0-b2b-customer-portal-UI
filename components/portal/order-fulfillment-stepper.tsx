"use client"

import { Check, Package, Truck, MapPin, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const steps = [
  {
    id: 1,
    title: "Order Placed",
    description: "May 10, 2026 at 2:30 PM",
    icon: Package,
    status: "complete",
  },
  {
    id: 2,
    title: "Processing",
    description: "May 11, 2026 at 9:15 AM",
    icon: CheckCircle2,
    status: "complete",
  },
  {
    id: 3,
    title: "Shipped",
    description: "May 12, 2026 at 11:00 AM",
    icon: Truck,
    status: "current",
  },
  {
    id: 4,
    title: "Delivered",
    description: "Expected May 15, 2026",
    icon: MapPin,
    status: "upcoming",
  },
]

export function OrderFulfillmentStepper() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-foreground">
          Order Fulfillment Status
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Order #ORD-2024-0847 - Acme Industrial Parts
        </p>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Progress Line */}
          <div className="absolute left-6 top-6 h-[calc(100%-48px)] w-0.5 bg-border" />
          <div
            className="absolute left-6 top-6 w-0.5 bg-brand-blue transition-all duration-500"
            style={{ height: "calc(50% + 12px)" }}
          />

          {/* Steps */}
          <div className="relative space-y-6">
            {steps.map((step, index) => {
              const StepIcon = step.icon
              const isComplete = step.status === "complete"
              const isCurrent = step.status === "current"

              return (
                <div key={step.id} className="flex gap-4">
                  {/* Step Indicator */}
                  <div
                    className={cn(
                      "relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                      isComplete
                        ? "border-brand-blue bg-brand-blue text-white"
                        : isCurrent
                        ? "border-brand-orange bg-brand-orange text-white animate-pulse"
                        : "border-border bg-card text-muted-foreground"
                    )}
                  >
                    {isComplete ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      <StepIcon className="h-5 w-5" />
                    )}
                  </div>

                  {/* Step Content */}
                  <div className="flex flex-col justify-center min-w-0 pt-1">
                    <h4
                      className={cn(
                        "text-sm font-medium",
                        isComplete || isCurrent
                          ? "text-foreground"
                          : "text-muted-foreground"
                      )}
                    >
                      {step.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {step.description}
                    </p>
                    {isCurrent && (
                      <span className="inline-flex items-center gap-1 mt-1.5 text-xs font-medium text-brand-orange">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-orange animate-pulse" />
                        In Transit
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
