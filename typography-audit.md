# Typography Audit Report

## 1. Global Font Setup

**What font family is currently used globally?**
- `--font-sans: 'Inter', 'Inter Fallback', system-ui, sans-serif;`

**Where is it defined?**
- `globals.css` line 90 in the `@theme inline` block

**Is Inter actually imported or loaded?**
- **YES** - Inter is imported via `next/font/google` in `layout.tsx`:
```tsx
import { Inter, Geist_Mono } from 'next/font/google'
const _inter = Inter({ subsets: ["latin"] });
```

**ISSUE**: The font is imported but the variable `_inter` is prefixed with underscore and **never used**. The `className` from the Inter font instance is not applied to `<html>` or `<body>`.

**What fallback font is being used?**
- Currently: `'Inter Fallback', system-ui, sans-serif` - but since Inter's className is not applied, the browser will use whatever `'Inter'` means to it (likely nothing, falling back to system-ui).

**Actual code from layout.tsx body:**
```tsx
<body className="font-sans antialiased">
```

This uses `font-sans` which maps to `--font-sans` from globals.css, but without the font instance className, **Inter is not actually being rendered**.

---

## 2. Font Imports

| Method | Font | Status |
|--------|------|--------|
| `next/font/google` | Inter | Imported but **NOT APPLIED** |
| `next/font/google` | Geist_Mono | Imported but **NOT APPLIED** |
| CSS @import | None | N/A |
| @font-face | None | N/A |

**Problem**: Both fonts are imported as `_inter` and `_geistMono` (with underscore prefix indicating "unused") and their `className` properties are never applied to any element.

---

## 3. Tailwind Font Configuration

**No `tailwind.config.js` or `tailwind.config.ts` exists** - this project uses TailwindCSS v4 with CSS-based configuration.

Font configuration in `globals.css`:
```css
@theme inline {
  --font-sans: 'Inter', 'Inter Fallback', system-ui, sans-serif;
  --font-mono: 'Geist Mono', 'Geist Mono Fallback', monospace;
}
```

**Which class is applied to body?**
```tsx
<body className="font-sans antialiased">
```

---

## 4. Typography Classes

### Custom Classes in globals.css:

| Class | Definition |
|-------|------------|
| `.page-title` | 30px / 38px / 700 |
| `.card-title` | 18px / 24px / 600 |
| `.section-title` | 16px / 22px / 600 |
| `.table-header` | 12px / 16px / 600 / uppercase / letter-spacing: 0.04em |
| `.table-body` | 14px / 20px |
| `.table-value` | 14px / 20px / 500 |
| `.table-value-important` | 14px / 20px / 600 |
| `.money` | text-align: right / tabular-nums / nowrap / 500 |
| `.numeric` | font-family: var(--font-sans) / tabular-nums |

### Current Usage by Element Type:

| Element | Current Classes |
|---------|-----------------|
| Page titles | `page-title text-foreground` |
| Card titles | `card-title text-foreground` OR `text-lg font-semibold text-foreground` (inconsistent) |
| Section titles | Not consistently using `.section-title` |
| Table headers | `table-header text-muted-foreground` |
| Table body cells | `table-body` on TableRow |
| Labels | `text-xs font-semibold text-muted-foreground uppercase tracking-wider` |
| Metadata | `text-sm text-muted-foreground` |
| Buttons | `text-sm font-medium` (from shadcn/ui button) |
| Status badges | `text-xs font-semibold` |
| Sidebar nav items | `text-sm font-medium` |
| KPI card numbers | `text-2xl font-semibold text-foreground` |
| Money values | `money text-foreground` OR `money text-muted-foreground` |
| Quantity values | `tabular-nums` or `text-right tabular-nums` |
| Dates | `tabular-nums` or `text-muted-foreground tabular-nums` |
| Order numbers | `table-value-important text-foreground tabular-nums` |
| PO numbers | `text-muted-foreground tabular-nums` |
| SKUs | `text-muted-foreground text-xs` |
| Shipment numbers | `tabular-nums` |
| Tracking numbers | `table-value tabular-nums text-brand-blue` |

---

## 5. Actual Font Sizes and Weights

| Element | font-size | line-height | font-weight | letter-spacing | color |
|---------|-----------|-------------|-------------|----------------|-------|
| Page title | 30px | 38px | 700 | - | text-foreground |
| Card title | 18px | 24px | 600 | - | text-foreground |
| Table header | 12px | 16px | 600 | 0.04em | text-muted-foreground |
| Table body cell | 14px | 20px | normal | - | varies |
| Money value | 14px | 20px | 500 | - | varies |
| Quantity value | 14px | 20px | normal | - | text-muted-foreground |
| Status badge | 12px | - | 600 | - | varies by status |
| Button text | 14px (0.875rem) | - | 500 | - | varies |
| Sidebar nav item | 14px (0.875rem) | - | 500 | - | white/70 or white |

---

## 6. Numeric Typography

### CSS Rules Present:

**In `.money` class:**
```css
.money {
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  font-weight: 500;
}
```

**In `.numeric` class:**
```css
.numeric {
  font-family: var(--font-sans);
  font-variant-numeric: tabular-nums;
}
```

### Missing CSS Rules:
- `lining-nums` is NOT specified
- `font-feature-settings: "tnum" 1, "lnum" 1;` is NOT present

### Where tabular-nums is Applied:

| Field Type | Applied? | Method |
|------------|----------|--------|
| Money values | YES | `.money` class |
| Extended prices | YES | `.money` class |
| Order totals | YES | `.money` class |
| Subtotal/Tax/Shipping | YES | `.money` class |
| Quantities | YES | `tabular-nums` Tailwind class |
| Dates | YES | `tabular-nums` Tailwind class |
| Order numbers | YES | `tabular-nums` Tailwind class |
| PO numbers | YES | `tabular-nums` Tailwind class |
| SKUs | NO | Only `text-xs` applied |
| Shipment numbers | YES | `tabular-nums` Tailwind class |
| Tracking numbers | YES | `tabular-nums` Tailwind class |

---

## 7. Table Alignment

### Orders Table (`orders-list.tsx`):

| Column | Alignment | Width |
|--------|-----------|-------|
| Order | left | auto |
| PO Number | left | auto |
| Order Date | left | auto |
| Items | **right** | w-20 (80px) |
| Total | **right** | w-[140px] + pr-6 |
| Status | left | w-[130px] |
| Est. Delivery | left | auto |
| Actions | - | w-10 |

**Headers**: Total and Items headers have `text-right`

### Line Items Table (`order-summary.tsx`):

| Column | Alignment | Width |
|--------|-----------|-------|
| # | center | w-12 |
| Description | left | min-w-[200px] |
| SKU | left | w-28 |
| Qty | **right** | w-20 + pr-4 |
| Unit Price | **right** | w-[110px] + pr-4 |
| Extended | **right** | w-[120px] + pr-6 |
| Status | left | w-[120px] |
| Shipments | left | w-32 |

**Headers**: Qty, Unit Price, Extended headers have `text-right`

---

## 8. Identifier Formatting

**No CSS or JavaScript is modifying identifiers.**

Checked patterns:
- `SO-0845` - rendered as-is
- `ORD-2024-001` - rendered as-is
- `PO-45678` - rendered as-is
- `PVC-3-SCH40` - rendered as-is

The `letter-spacing: 0.04em` is only on `.table-header` class (uppercase labels), not on data values.

**Identifiers are preserved without added spaces.**

---

## 9. Code Snippets

### globals.css Typography Classes:
```css
.page-title {
  font-size: 30px;
  line-height: 38px;
  font-weight: 700;
}

.card-title {
  font-size: 18px;
  line-height: 24px;
  font-weight: 600;
}

.table-header {
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.table-body {
  font-size: 14px;
  line-height: 20px;
}

.money {
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  font-weight: 500;
}
```

### layout.tsx Font Setup:
```tsx
import { Inter, Geist_Mono } from 'next/font/google'
const _inter = Inter({ subsets: ["latin"] });  // NOT USED
const _geistMono = Geist_Mono({ subsets: ["latin"] }); // NOT USED

<body className="font-sans antialiased">
```

### Button Component (text-sm font-medium):
```tsx
const buttonVariants = cva(
  "... text-sm font-medium ...",
```

---

## 10. Final Summary Checklist

| Check | Status |
|-------|--------|
| Inter loaded globally | **NO** - imported but className not applied |
| Body uses Inter | **NO** - uses `font-sans` but Inter font instance not connected |
| Page title matches 30px / 38px / 700 | **YES** |
| Table body matches 14px / 20px | **YES** |
| Table headers match 12px uppercase 600 | **YES** |
| Money values use tabular numerals | **YES** |
| Money values are right-aligned | **YES** |
| Quantity values are right-aligned | **YES** |
| Identifiers preserved without added spaces | **YES** |
| Typography controlled by reusable classes | **PARTIAL** - classes exist but not consistently used everywhere |

---

## Critical Issue

**Inter font is NOT actually being rendered.** The font is imported via `next/font/google` but the font instance's `className` is never applied to the DOM. The body uses `font-sans` which references `'Inter'` by name in CSS, but without the actual font being loaded by Next.js, it will fall back to system fonts.
