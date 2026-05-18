"use client"

import { AppSidebar } from "@/components/portal/app-sidebar"
import { TopNavigation } from "@/components/portal/top-navigation"
import { LatestDocuments } from "@/components/portal/latest-documents"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, FolderOpen } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const folders = [
  { name: "Invoices", count: 24, color: "bg-brand-blue" },
  { name: "Packing Lists", count: 18, color: "bg-brand-orange" },
  { name: "Certificates", count: 12, color: "bg-brand-teal" },
  { name: "Reports", count: 8, color: "bg-brand-navy" },
]

export default function DocumentsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <div className="flex-1 flex flex-col ml-64">
        <TopNavigation title="Documents" />
        <main className="flex-1 p-6">
          {/* Folders */}
          <div className="mb-6">
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">Folders</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {folders.map((folder) => (
                <Card 
                  key={folder.name} 
                  className="cursor-pointer hover:shadow-md transition-shadow border-0 shadow-sm"
                >
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${folder.color}/10`}>
                      <FolderOpen className={`h-5 w-5 ${folder.color.replace('bg-', 'text-')}`} />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{folder.name}</p>
                      <p className="text-sm text-muted-foreground font-mono">{folder.count} files</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* All Documents */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {/* Search - Left aligned */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search documents..."
                    className="w-64 pl-9 bg-muted/50 border-0"
                  />
                </div>
                {/* Type Filter */}
                <Select defaultValue="all">
                  <SelectTrigger className="w-36 bg-muted/50 border-0">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="xlsx">Excel</SelectItem>
                    <SelectItem value="zip">Archive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <LatestDocuments showAll />
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
