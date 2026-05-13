"use client"

import { Package, Truck, CheckCircle, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const stats = [
  {
    title: "Total Orders",
    value: "156",
    change: "+12%",
    changeType: "positive",
    icon: Package,
    color: "text-brand-blue",
    bgColor: "bg-brand-blue/10",
  },
  {
    title: "In Transit",
    value: "8",
    change: "3 arriving today",
    changeType: "neutral",
    icon: Truck,
    color: "text-brand-orange",
    bgColor: "bg-brand-orange/10",
  },
  {
    title: "Delivered",
    value: "143",
    change: "98% on time",
    changeType: "positive",
    icon: CheckCircle,
    color: "text-brand-teal",
    bgColor: "bg-brand-teal/10",
  },
  {
    title: "Pending",
    value: "5",
    change: "Awaiting confirmation",
    changeType: "neutral",
    icon: Clock,
    color: "text-muted-foreground",
    bgColor: "bg-muted",
  },
]

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const IconComponent = stat.icon
        return (
          <Card key={stat.title} className="border-0 shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-semibold text-foreground mt-1">
                    {stat.value}
                  </p>
                  <p
                    className={cn(
                      "text-xs mt-1",
                      stat.changeType === "positive"
                        ? "text-brand-teal"
                        : "text-muted-foreground"
                    )}
                  >
                    {stat.change}
                  </p>
                </div>
                <div className={cn("rounded-lg p-2.5", stat.bgColor)}>
                  <IconComponent className={cn("h-5 w-5", stat.color)} />
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
