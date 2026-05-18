import { AppSidebar } from "@/components/portal/app-sidebar"
import { OrderSummary } from "@/components/portal/order-summary"
import { ArrowLeft, Bell, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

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
      <div className="flex-1 ml-64 flex flex-col">
        {/* Full-width Page Header Bar - matches Orders dashboard */}
        <header className="bg-card border-b border-border px-8 py-4">
          <div className="flex items-center justify-between max-w-[1400px]">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground -ml-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to orders
                </Button>
              </Link>
              <div className="h-6 w-px bg-border" />
              <h1 className="page-title text-foreground">Order SO-0845</h1>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Export Button */}
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
              
              {/* Notification Bell */}
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-brand-orange text-white text-xs border-2 border-card">
                  3
                </Badge>
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1 px-8 py-6">
          <div className="max-w-[1400px]">
            <OrderSummary orderId={id} />
          </div>
        </main>
      </div>
    </div>
  )
}
