"use client"

import {
  FileText,
  FileSpreadsheet,
  FileImage,
  File,
  Download,
  ExternalLink,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const documents = [
  {
    id: 1,
    name: "Invoice #INV-2024-0847",
    type: "pdf",
    size: "245 KB",
    date: "May 12, 2026",
    category: "Invoice",
  },
  {
    id: 2,
    name: "Packing List - Order #847",
    type: "pdf",
    size: "128 KB",
    date: "May 12, 2026",
    category: "Shipping",
  },
  {
    id: 3,
    name: "Q2 2026 Price List",
    type: "xlsx",
    size: "1.2 MB",
    date: "May 10, 2026",
    category: "Catalog",
  },
  {
    id: 4,
    name: "Product Specifications",
    type: "pdf",
    size: "3.4 MB",
    date: "May 8, 2026",
    category: "Technical",
  },
  {
    id: 5,
    name: "Compliance Certificate",
    type: "pdf",
    size: "512 KB",
    date: "May 5, 2026",
    category: "Compliance",
  },
  {
    id: 6,
    name: "Product Images Bundle",
    type: "zip",
    size: "8.7 MB",
    date: "May 3, 2026",
    category: "Media",
  },
]

const fileTypeConfig: Record<
  string,
  { icon: typeof FileText; color: string; bgColor: string }
> = {
  pdf: {
    icon: FileText,
    color: "text-red-600",
    bgColor: "bg-red-50",
  },
  xlsx: {
    icon: FileSpreadsheet,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  xls: {
    icon: FileSpreadsheet,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  png: {
    icon: FileImage,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  jpg: {
    icon: FileImage,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  zip: {
    icon: File,
    color: "text-brand-orange",
    bgColor: "bg-orange-50",
  },
  default: {
    icon: File,
    color: "text-brand-blue",
    bgColor: "bg-blue-50",
  },
}

export function LatestDocuments() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div>
          <CardTitle className="text-lg font-semibold text-foreground">
            Latest Documents
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            Recently shared files and documents
          </p>
        </div>
        <Button variant="outline" size="sm" className="text-brand-blue border-brand-blue/30 hover:bg-brand-blue/5">
          View All Documents
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {documents.map((doc) => {
            const config = fileTypeConfig[doc.type] || fileTypeConfig.default
            const IconComponent = config.icon

            return (
              <div
                key={doc.id}
                className="group relative flex items-start gap-3 rounded-lg border border-border bg-card p-4 transition-all hover:border-brand-blue/30 hover:shadow-sm"
              >
                {/* File Icon */}
                <div
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                    config.bgColor
                  )}
                >
                  <IconComponent className={cn("h-5 w-5", config.color)} />
                </div>

                {/* File Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-foreground truncate pr-8">
                    {doc.name}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground uppercase">
                      {doc.type}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {doc.size}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {doc.date}
                  </p>
                </div>

                {/* Actions */}
                <div className="absolute right-3 top-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-muted-foreground hover:text-brand-blue"
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-muted-foreground hover:text-brand-blue"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>

                {/* Category Badge */}
                <span className="absolute bottom-3 right-3 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
                  {doc.category}
                </span>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
