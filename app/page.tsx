import { AppSidebar } from "@/components/portal/app-sidebar"
import { OrdersList } from "@/components/portal/orders-list"
import { Package, Bell, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function OrdersPage() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <AppSidebar />

      {/* Main Content */}
      <div className="flex-1 ml-64 flex flex-col">
        {/* Full-width Page Header Bar */}
        <header className="bg-card border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-11 w-11 rounded-xl bg-brand-navy/10 flex items-center justify-center flex-shrink-0">
                <Package className="h-5 w-5 text-brand-navy" />
              </div>
              <div>
                <h1 className="page-title text-foreground">Orders</h1>
                <p className="text-sm text-muted-foreground">View and manage all your orders</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Notification Bell */}
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-brand-orange text-white text-xs border-2 border-card">
                  3
                </Badge>
              </Button>
              
              {/* Export Button */}
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6">
          <OrdersList />
        </main>
      </div>
    </div>
  )
}
