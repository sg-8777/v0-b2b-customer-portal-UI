"use client"

import { use } from "react"
import { AppSidebar } from "@/components/portal/app-sidebar"
import { TopNavigation } from "@/components/portal/top-navigation"
import { ShipmentDetail } from "@/components/portal/shipment-detail"

export default function ShipmentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)

  return (
    <div className="min-h-screen bg-background flex">
      <AppSidebar />
      <div className="flex-1 flex flex-col ml-64">
        <TopNavigation 
          title="Shipment Details" 
          subtitle="Track and manage shipment"
        />
        <main className="flex-1 p-6">
          <ShipmentDetail shipmentId={id} />
        </main>
      </div>
    </div>
  )
}
