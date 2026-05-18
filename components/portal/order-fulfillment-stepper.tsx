"use client"

import { Check, Package, Truck, MapPin, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const defaultSteps = [
  {
    id: 1,
    title: "Order Placed",
    description: "May 10, 2026 at 2:30 PM",
    icon: Package,
  },
  {
    id: 2,
    title: "Processing",
    description: "May 11, 2026 at 9:15 AM",
    icon: CheckCircle2,
  },
  {
    id: 3,
    title: "Shipped",
    description: "May 12, 2026 at 11:00 AM",
    icon: Truck,
  },
  {
    id: 4,
    title: "Delivered",
    description: "Expected May 15, 2026",
    icon: MapPin,
  },
]

interface OrderFulfillmentStepperProps {
  currentStep?: number
  compact?: boolean
}

export function OrderFulfillmentStepper({ 
  currentStep = 3, 
  compact = false 
}: OrderFulfillmentStepperProps) {
  const getStepStatus = (stepId: number) => {
    if (stepId < currentStep) return "complete"
    if (stepId === currentStep) return "current"
    return "upcoming"
  }

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        {defaultSteps.map((step, index) => {
          const status = getStepStatus(step.id)
          const isComplete = status === "complete"
          const isCurrent = status === "current"

          return (
            <div key={step.id} className="flex items-center">
              <div
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium",
                  isComplete
                    ? "bg-brand-blue text-white"
                    : isCurrent
                    ? "bg-brand-orange text-white"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {isComplete ? <Check className="h-3 w-3" /> : step.id}
              </div>
              {index < defaultSteps.length - 1 && (
                <div
                  className={cn(
                    "h-0.5 w-6",
                    step.id < currentStep ? "bg-brand-blue" : "bg-muted"
                  )}
                />
              )}
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-foreground">
          Order Fulfillment Status
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Order <span className="identifier">#ORD-2024-0847</span> - Acme Industrial Parts
        </p>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Progress Line */}
          <div className="absolute left-6 top-6 h-[calc(100%-48px)] w-0.5 bg-border" />
          <div
            className="absolute left-6 top-6 w-0.5 bg-brand-blue transition-all duration-500"
            style={{ height: `calc(${((currentStep - 1) / (defaultSteps.length - 1)) * 100}% - 12px)` }}
          />

          {/* Steps */}
          <div className="relative space-y-6">
            {defaultSteps.map((step) => {
              const StepIcon = step.icon
              const status = getStepStatus(step.id)
              const isComplete = status === "complete"
              const isCurrent = status === "current"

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
