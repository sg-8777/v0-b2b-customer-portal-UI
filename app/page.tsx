import { AppSidebar } from "@/components/portal/app-sidebar"
import { TopNavigation } from "@/components/portal/top-navigation"
import { OrdersList } from "@/components/portal/orders-list"
import { Package } from "lucide-react"

export default function OrdersPage() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <AppSidebar />

      {/* Main Content */}
      <div className="flex-1 ml-64">
        <TopNavigation />

        <main className="p-6">
          {/* Page Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-lg bg-brand-navy/10 flex items-center justify-center">
              <Package className="h-5 w-5 text-brand-navy" />
            </div>
            <div>
              <h1 className="page-title text-foreground">Orders</h1>
              <p className="text-sm text-muted-foreground">View and manage all your orders</p>
            </div>
          </div>

          <OrdersList />
        </main>
      </div>
    </div>
  )
}
