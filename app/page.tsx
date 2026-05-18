import { AppSidebar } from "@/components/portal/app-sidebar"
import { OrdersList } from "@/components/portal/orders-list"
import { Package, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

export default function OrdersPage() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <AppSidebar />

      {/* Main Content */}
      <div className="flex-1 ml-64">
        <main className="p-6 space-y-6">
          {/* Page Header Card */}
          <Card className="border border-border shadow-sm">
            <div className="flex items-center justify-between p-5">
              <div className="flex items-center gap-4">
                <div className="h-11 w-11 rounded-xl bg-brand-navy/10 flex items-center justify-center flex-shrink-0">
                  <Package className="h-5 w-5 text-brand-navy" />
                </div>
                <div>
                  <h1 className="page-title text-foreground">Orders</h1>
                  <p className="text-sm text-muted-foreground">View and manage all your orders</p>
                </div>
              </div>
              
              {/* Notification Bell */}
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-brand-orange text-white text-xs border-2 border-card">
                  3
                </Badge>
              </Button>
            </div>
          </Card>

          <OrdersList />
        </main>
      </div>
    </div>
  )
}
