import { AppSidebar } from "@/components/portal/app-sidebar"
import { TopNavigation } from "@/components/portal/top-navigation"
import { StatsCards } from "@/components/portal/stats-cards"
import { OrderFulfillmentStepper } from "@/components/portal/order-fulfillment-stepper"
import { RecentOrdersTable } from "@/components/portal/recent-orders-table"
import { LatestDocuments } from "@/components/portal/latest-documents"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <AppSidebar />

      {/* Main Content */}
      <div className="flex-1 ml-64">
        <TopNavigation />

        <main className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-foreground">
              Welcome back, John
            </h1>
            <p className="text-muted-foreground mt-1">
              {"Here's what's happening with your orders today."}
            </p>
          </div>

          {/* Stats Cards */}
          <StatsCards />

          {/* Order Stepper and Recent Orders */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            <div className="lg:col-span-1">
              <OrderFulfillmentStepper />
            </div>
            <div className="lg:col-span-2">
              <RecentOrdersTable />
            </div>
          </div>

          {/* Latest Documents */}
          <div className="mt-6">
            <LatestDocuments />
          </div>
        </main>
      </div>
    </div>
  )
}
