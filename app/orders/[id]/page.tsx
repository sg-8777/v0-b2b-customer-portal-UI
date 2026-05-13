import { AppSidebar } from "@/components/portal/app-sidebar"
import { TopNavigation } from "@/components/portal/top-navigation"
import { OrderSummary } from "@/components/portal/order-summary"

interface OrderDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  const { id } = await params
  
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <AppSidebar />

      {/* Main Content */}
      <div className="flex-1 ml-64">
        <TopNavigation />

        <main className="p-6">
          <OrderSummary orderId={id} />
        </main>
      </div>
    </div>
  )
}
