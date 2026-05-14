"use client"

import { Bell, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface TopNavigationProps {
  title?: string
  subtitle?: string
}

export function TopNavigation({ title, subtitle }: TopNavigationProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card">
      <div className="flex h-16 items-center px-6">
        {/* Page Title - Left */}
        <div className="w-48 shrink-0">
          {title && (
            <h1 className="text-lg font-semibold text-foreground">{title}</h1>
          )}
          {subtitle && (
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          )}
        </div>

        {/* Search - Center */}
        <div className="flex-1 flex justify-center">
          <div className="relative w-full max-w-md hidden md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search orders, shipments..."
              className="w-full pl-9 bg-muted/50 border-0 focus-visible:ring-1 focus-visible:ring-brand-blue"
            />
          </div>
        </div>

        {/* Notifications - Right */}
        <div className="w-48 shrink-0 flex justify-end">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5 text-muted-foreground" />
            <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-brand-orange text-white text-xs border-2 border-card">
              3
            </Badge>
          </Button>
        </div>
      </div>
    </header>
  )
}
