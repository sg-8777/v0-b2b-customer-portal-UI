import { AppSidebar } from "@/components/portal/app-sidebar"
import { TopNavigation } from "@/components/portal/top-navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Truck } from "lucide-react"

export default function ShipmentsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <div className="flex-1 ml-64">
        <TopNavigation 
          title="Shipments" 
          subtitle="Track all your shipments"
        />
        <main className="p-6">
          <Card className="border-0 shadow-sm">
            <CardContent className="py-12 text-center">
              <Truck className="h-12 w-12 mx-auto text-muted-foreground/50" />
              <p className="mt-4 text-lg font-medium text-foreground">Shipments</p>
              <p className="text-muted-foreground">Coming soon</p>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
