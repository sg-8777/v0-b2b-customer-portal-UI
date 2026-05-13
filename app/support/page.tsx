import { AppSidebar } from "@/components/portal/app-sidebar"
import { TopNavigation } from "@/components/portal/top-navigation"
import { Card, CardContent } from "@/components/ui/card"
import { HelpCircle } from "lucide-react"

export default function SupportPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <div className="flex-1 ml-64">
        <TopNavigation 
          title="Support" 
          subtitle="Get help and support"
        />
        <main className="p-6">
          <Card className="border-0 shadow-sm">
            <CardContent className="py-12 text-center">
              <HelpCircle className="h-12 w-12 mx-auto text-muted-foreground/50" />
              <p className="mt-4 text-lg font-medium text-foreground">Support</p>
              <p className="text-muted-foreground">Coming soon</p>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
