"use client"

import { AppSidebar } from "@/components/portal/app-sidebar"
import { TopNavigation } from "@/components/portal/top-navigation"
import { LatestDocuments } from "@/components/portal/latest-documents"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, Upload, FolderOpen } from "lucide-react"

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
        <TopNavigation 
          title="Documents" 
          subtitle="Access and manage your documents"
        />
        <main className="flex-1 p-6">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Documents</h1>
              <p className="text-muted-foreground">Access and manage your documents</p>
            </div>
            <Button className="bg-brand-blue hover:bg-brand-blue/90">
              <Upload className="h-4 w-4 mr-2" />
              Upload Document
            </Button>
          </div>

          {/* Search and Filter */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search documents..."
                    className="pl-9"
                  />
                </div>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Folders */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Folders</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {folders.map((folder) => (
                <Card 
                  key={folder.name} 
                  className="cursor-pointer hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${folder.color}/10`}>
                      <FolderOpen className={`h-5 w-5 ${folder.color.replace('bg-', 'text-')}`} />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{folder.name}</p>
                      <p className="text-sm text-muted-foreground">{folder.count} files</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* All Documents */}
          <Card>
            <CardHeader>
              <CardTitle>All Documents</CardTitle>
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
