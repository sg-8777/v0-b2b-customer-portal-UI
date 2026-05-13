"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
  Package,
  Truck,
  FileText,
  HelpCircle,
  LogOut,
  User,
  Building2,
  ChevronUp,
  ChevronDown,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

const mainNavItems = [
  {
    title: "Orders",
    href: "/",
    icon: Package,
  },
  {
    title: "Shipments",
    href: "/shipments",
    icon: Truck,
  },
  {
    title: "Documents",
    href: "/documents",
    icon: FileText,
  },
  {
    title: "Support",
    href: "/support",
    icon: HelpCircle,
  },
]

export function AppSidebar() {
  const pathname = usePathname()
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col bg-brand-navy">
      {/* Logo Section */}
      <div className="flex h-16 items-center gap-3 px-6">
        <Image
          src="/logos/clarity-logo.svg"
          alt="Clarity"
          width={140}
          height={40}
          className="h-8 w-auto"
        />
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        <div className="mb-2 px-3 text-xs font-medium uppercase tracking-wider text-white/50">
          Main
        </div>
        {mainNavItems.map((item) => {
          const isActive = pathname === item.href || 
            (item.href === "/" && pathname === "/") ||
            (item.href !== "/" && pathname.startsWith(item.href))
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-brand-blue text-white"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.title}
            </Link>
          )
        })}
      </nav>

      {/* User Profile Section with Popover */}
      <div className="border-t border-white/10 p-4">
        <Popover open={isUserMenuOpen} onOpenChange={setIsUserMenuOpen}>
          <PopoverTrigger asChild>
            <button className="flex w-full items-center gap-3 rounded-lg p-2 transition-colors hover:bg-white/5">
              <Avatar className="h-10 w-10 border-2 border-brand-blue bg-brand-blue">
                <AvatarImage src="/avatars/user.jpg" alt="User" />
                <AvatarFallback className="bg-brand-blue text-white font-semibold">
                  JS
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0 text-left">
                <p className="truncate text-sm font-medium text-white">John Smith</p>
                <p className="truncate text-xs text-white/60 flex items-center gap-1">
                  <Building2 className="h-3 w-3" />
                  Acme construct
                </p>
              </div>
              {isUserMenuOpen ? (
                <ChevronUp className="h-4 w-4 text-white/60" />
              ) : (
                <ChevronDown className="h-4 w-4 text-white/60" />
              )}
            </button>
          </PopoverTrigger>
          <PopoverContent 
            side="top" 
            align="start" 
            className="w-56 p-0 bg-brand-navy border-white/10"
            sideOffset={8}
          >
            {/* User Info Header */}
            <div className="p-3 border-b border-white/10">
              <p className="text-sm font-medium text-white">John Smith</p>
              <p className="text-xs text-white/60">john.smith@acme.com</p>
              <p className="text-xs text-white/50 mt-1">Acme construction - Buyer</p>
            </div>
            
            {/* Menu Items - MVP only */}
            <div className="p-2">
              <Link
                href="/profile"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white transition-colors"
                onClick={() => setIsUserMenuOpen(false)}
              >
                <User className="h-4 w-4" />
                My profile
              </Link>
              <Link
                href="/company"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white transition-colors"
                onClick={() => setIsUserMenuOpen(false)}
              >
                <Building2 className="h-4 w-4" />
                Company information
              </Link>
              <button
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-brand-orange hover:bg-white/5 transition-colors"
                onClick={() => setIsUserMenuOpen(false)}
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Central Conduit Branding */}
      <div className="px-6 pb-4">
        <div className="flex items-center gap-2">
          <Image
            src="/logos/central-conduit-white.svg"
            alt="Central Conduit"
            width={120}
            height={24}
            className="h-5 w-auto opacity-60"
          />
        </div>
      </div>
    </aside>
  )
}
