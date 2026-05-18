"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, Download, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TableCell } from "@/components/ui/table"

/* =============================================================================
   PAGE HEADER
   Standard page header with back link, title, and optional actions
   ============================================================================= */

interface PageHeaderProps {
  title: React.ReactNode
  backHref?: string
  backLabel?: string
  actions?: React.ReactNode
  children?: React.ReactNode
}

export function PageHeader({
  title,
  backHref,
  backLabel = "Back",
  actions,
  children,
}: PageHeaderProps) {
  return (
    <div>
      {backHref && (
        <BackLink href={backHref} className="mb-4">
          {backLabel}
        </BackLink>
      )}
      <div className="flex items-center justify-between gap-4">
        <h1 className="page-title text-foreground">{title}</h1>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
      {children}
    </div>
  )
}

/* =============================================================================
   BACK LINK
   Consistent back navigation link with arrow icon
   ============================================================================= */

interface BackLinkProps {
  href: string
  children: React.ReactNode
  className?: string
}

export function BackLink({ href, children, className }: BackLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-1 text-sm text-brand-blue hover:underline",
        className
      )}
    >
      <ArrowLeft className="h-4 w-4" />
      {children}
    </Link>
  )
}

/* =============================================================================
   TABS
   Standard tab navigation for page sections
   ============================================================================= */

interface Tab {
  id: string
  label: string
  count?: number
  hasNew?: boolean
}

interface TabsProps {
  tabs: Tab[]
  activeTab: string
  onTabChange: (tabId: string) => void
  className?: string
}

export function Tabs({ tabs, activeTab, onTabChange, className }: TabsProps) {
  return (
    <div className={cn("border-b border-border", className)}>
      <nav className="flex gap-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "relative py-3 text-sm font-medium transition-colors",
              activeTab === tab.id
                ? "text-brand-blue"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <span className="flex items-center gap-1.5">
              {tab.label}
              {tab.count !== undefined && (
                <span
                  className={cn(
                    "text-xs",
                    activeTab === tab.id
                      ? "text-brand-blue"
                      : "text-muted-foreground"
                  )}
                >
                  {tab.count}
                </span>
              )}
              {tab.hasNew && (
                <span className="text-xs text-brand-orange">new</span>
              )}
            </span>
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-blue" />
            )}
          </button>
        ))}
      </nav>
    </div>
  )
}

/* =============================================================================
   DATA CARD
   Card with icon header for displaying grouped information
   ============================================================================= */

interface DataCardProps {
  icon?: React.ReactNode
  title: string
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
}

export function DataCard({
  icon,
  title,
  action,
  children,
  className,
}: DataCardProps) {
  return (
    <div
      className={cn("rounded-xl border-0 bg-card shadow-sm", className)}
    >
      <div className="flex items-center justify-between px-6 pt-6 pb-2">
        <div className="flex items-center gap-2">
          {icon && (
            <span className="text-brand-blue [&>svg]:h-5 [&>svg]:w-5">
              {icon}
            </span>
          )}
          <h3 className="card-title text-foreground">{title}</h3>
        </div>
        {action}
      </div>
      <div className="px-6 pb-6">{children}</div>
    </div>
  )
}

/* =============================================================================
   MONEY CELL
   Right-aligned table cell with tabular numerals for monetary values
   ============================================================================= */

interface MoneyCellProps extends React.ComponentProps<typeof TableCell> {
  children: React.ReactNode
  important?: boolean
}

export function MoneyCell({
  children,
  important = false,
  className,
  ...props
}: MoneyCellProps) {
  return (
    <TableCell
      className={cn(
        "money",
        important ? "table-value-important text-foreground" : "text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
    </TableCell>
  )
}

/* =============================================================================
   IDENTIFIER CELL
   Table cell for order numbers, PO numbers, SKUs, shipment numbers, tracking numbers
   ============================================================================= */

interface IdentifierCellProps extends React.ComponentProps<typeof TableCell> {
  children: React.ReactNode
  important?: boolean
  href?: string
  external?: boolean
}

export function IdentifierCell({
  children,
  important = false,
  href,
  external = false,
  className,
  ...props
}: IdentifierCellProps) {
  const content = href ? (
    external ? (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-brand-blue hover:underline flex items-center gap-1"
      >
        {children}
        <ExternalLink className="h-3 w-3" />
      </a>
    ) : (
      <Link href={href} className="hover:text-brand-blue transition-colors">
        {children}
      </Link>
    )
  ) : (
    children
  )

  return (
    <TableCell
      className={cn(
        "identifier",
        important
          ? "table-value-important text-foreground"
          : "text-muted-foreground",
        href && "text-brand-blue",
        className
      )}
      {...props}
    >
      {content}
    </TableCell>
  )
}

/* =============================================================================
   STATUS BADGE
   Compact 12px badge for order/shipment statuses
   ============================================================================= */

type StatusType =
  | "shipped"
  | "in_transit"
  | "delivered"
  | "processing"
  | "partially_shipped"
  | "scheduled"
  | "pending"

const statusConfig: Record<
  StatusType,
  { label: string; className: string }
> = {
  shipped: {
    label: "Shipped",
    className: "bg-brand-blue/10 text-brand-blue border-brand-blue/20",
  },
  in_transit: {
    label: "In Transit",
    className: "bg-brand-orange/10 text-brand-orange border-brand-orange/20",
  },
  delivered: {
    label: "Delivered",
    className: "bg-brand-teal/10 text-brand-teal border-brand-teal/20",
  },
  processing: {
    label: "Processing",
    className: "bg-brand-orange/10 text-brand-orange border-brand-orange/20",
  },
  partially_shipped: {
    label: "Partial",
    className: "bg-brand-orange/10 text-brand-orange border-brand-orange/20",
  },
  scheduled: {
    label: "Scheduled",
    className: "bg-muted text-muted-foreground border-border",
  },
  pending: {
    label: "Pending",
    className: "bg-muted text-muted-foreground border-border",
  },
}

interface StatusBadgeProps {
  status: StatusType | string
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status as StatusType] || {
    label: status,
    className: "bg-muted text-muted-foreground border-border",
  }

  return (
    <Badge
      variant="outline"
      className={cn("text-xs font-semibold", config.className, className)}
    >
      {config.label}
    </Badge>
  )
}

/* =============================================================================
   DOCUMENT ROW
   Consistent row for displaying documents with download action
   ============================================================================= */

interface DocumentRowProps {
  name: string
  type?: string
  size?: string
  date?: string
  isNew?: boolean
  onDownload?: () => void
  onClick?: () => void
  className?: string
}

export function DocumentRow({
  name,
  type = "PDF",
  size,
  date,
  isNew,
  onDownload,
  onClick,
  className,
}: DocumentRowProps) {
  const fileColors: Record<string, { bg: string; text: string }> = {
    pdf: { bg: "bg-red-100", text: "text-red-600" },
    xlsx: { bg: "bg-green-100", text: "text-green-600" },
    xls: { bg: "bg-green-100", text: "text-green-600" },
    zip: { bg: "bg-orange-100", text: "text-brand-orange" },
    default: { bg: "bg-blue-100", text: "text-brand-blue" },
  }

  const colors = fileColors[type.toLowerCase()] || fileColors.default

  return (
    <div
      className={cn(
        "flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors group",
        onClick && "cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "h-8 w-8 rounded flex items-center justify-center text-xs font-medium uppercase",
            colors.bg,
            colors.text
          )}
        >
          {type}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground truncate">
            {name}
          </p>
          {(size || date) && (
            <p className="text-xs text-muted-foreground">
              {[size, date].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
        {isNew && (
          <Badge className="bg-brand-orange/10 text-brand-orange border-brand-orange/20 text-xs">
            New
          </Badge>
        )}
      </div>
      {onDownload && (
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 opacity-0 group-hover:opacity-100"
          onClick={(e) => {
            e.stopPropagation()
            onDownload()
          }}
        >
          <Download className="h-4 w-4" />
        </Button>
      )}
    </div>
  )
}

/* =============================================================================
   SHIPMENT CARD HEADER
   Consistent header pattern for shipment cards with icon, title, status, and chevron
   ============================================================================= */

interface ShipmentCardHeaderProps {
  icon: React.ReactNode
  iconBgClassName?: string
  number: string
  status: StatusType | string
  carrier: string
  shippedDate?: string
  eta: string
  trackingUrl?: string
  isExpanded?: boolean
  className?: string
}

export function ShipmentCardHeader({
  icon,
  iconBgClassName = "bg-muted",
  number,
  status,
  carrier,
  shippedDate,
  eta,
  trackingUrl,
  isExpanded,
  className,
}: ShipmentCardHeaderProps) {
  return (
    <div className={cn("flex items-start gap-3", className)}>
      <div
        className={cn(
          "h-10 w-10 rounded-full flex items-center justify-center shrink-0",
          iconBgClassName
        )}
      >
        {icon}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <p className="font-semibold text-foreground">
              Shipment <span className="identifier">{number}</span>
            </p>
            <StatusBadge status={status} />
          </div>
          {isExpanded !== undefined && (
            <svg
              className={cn(
                "h-5 w-5 text-muted-foreground transition-transform shrink-0",
                isExpanded && "rotate-180"
              )}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          )}
        </div>

        <div className="flex items-center gap-2 mt-1 text-sm flex-wrap">
          <span className="text-foreground font-medium">{carrier}</span>
          <span className="text-muted-foreground">·</span>
          {shippedDate && (
            <>
              <span className="text-muted-foreground">
                Shipped {shippedDate}
              </span>
              <span className="text-muted-foreground">·</span>
            </>
          )}
          <span className="text-foreground font-medium">ETA {eta}</span>
          {trackingUrl && (
            <>
              <span className="text-muted-foreground">·</span>
              <a
                href={trackingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1 text-brand-blue hover:underline font-medium"
              >
                Track <ExternalLink className="h-3 w-3" />
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/* =============================================================================
   ICON BUTTON
   Small icon-only button for actions
   ============================================================================= */

interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode
  label: string
  variant?: "ghost" | "outline"
  size?: "sm" | "default"
}

export function IconButton({
  icon,
  label,
  variant = "ghost",
  size = "default",
  className,
  ...props
}: IconButtonProps) {
  return (
    <Button
      variant={variant}
      size="icon"
      className={cn(
        size === "sm" ? "h-7 w-7" : "h-8 w-8",
        "text-muted-foreground hover:text-brand-blue",
        className
      )}
      aria-label={label}
      {...props}
    >
      {icon}
    </Button>
  )
}
