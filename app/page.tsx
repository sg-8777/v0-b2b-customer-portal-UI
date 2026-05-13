import { AppSidebar } from "@/components/portal/app-sidebar"
import { TopNavigation } from "@/components/portal/top-navigation"
import { OrdersList } from "@/components/portal/orders-list"

export default function OrdersPage() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <AppSidebar />

      {/* Main Content */}
      <div className="flex-1 ml-64">
        <TopNavigation 
          title="Orders" 
          subtitle="View and manage all your orders"
        />

        <main className="p-6">
          <OrdersList />
        </main>
      </div>
    </div>
  )
}
