---
name: "CampusConnect — Design System"
description: "A crisp, modern light-mode design system for CampusConnect, a campus event discovery and registration platform built on an 8px grid."
---

## Overview

CampusConnect is a modern, clean campus event discovery and registration platform designed for university students. The interface feels approachable, organized, and trustworthy—balancing vibrant academic energy with effortless scannability. A crisp light-slate canvas (`#F8FAFC`) paired with pure white cards (`#FFFFFF`), authoritative Dark Navy typography (`#111827`), and a signature Violet brand accent (`#6D5EF8`) keeps event discovery and registration calm, fast, and clear.

## Colors

The palette anchors on **Violet** (`#6D5EF8`) for primary brand actions and active navigation states, set against a **Light Slate** background (`#F8FAFC`) and crisp white card surfaces (`#FFFFFF`). **Dark Navy** (`#111827`) and **Slate** (`#475569`) establish clear typographic hierarchy, while **Emerald Green** (`#10B981`) and **Coral** (`#F97360`) are reserved strictly for registration confirmation and capacity/warning states.

```yaml
colors:
  primary: "#6D5EF8"
  on-primary: "#FFFFFF"
  primary-hover: "#5543DF"
  primary-container: "#E4DFFF"
  on-primary-container: "#140067"
  surface: "#F8FAFC"
  on-surface: "#111827"
  surface-card: "#FFFFFF"
  on-surface-card: "#111827"
  surface-muted: "#F1F5F9"
  on-surface-muted: "#475569"
  on-surface-variant: "#475569"
  outline: "#E2E8F0"
  outline-strong: "#CBD5E1"
  success: "#10B981"
  on-success: "#393939"
  success-container: "#ECFDF5"
  on-success-container: "#065F46"
  coral: "#F97360"
  on-coral: "#343434"
  coral-container: "#FFF1EE"
  on-coral-container: "#9A2B1D"
```

## Typography

CampusConnect pairs **Wix Madefor Display** for crisp, geometric headings with **Instrument Sans** for highly legible UI labels and body copy, and **Spline Sans Mono** for dates, seat counts, and email pills. Every display and headline level above `32px` includes a `-mobile` counterpart.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.1px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The layout uses a centered max-width container (`1200px`) on desktop with a responsive 12-column / 3-column card grid that collapses cleanly to 1 column on mobile. All spacing strictly follows the **8px grid** (`8px`, `16px`, `24px`, `32px`).

```yaml
spacing:
  space-1: 8px
  space-2: 16px
  space-3: 24px
  space-4: 32px
  space-6: 48px
  space-8: 64px
```

## Elevation & Depth

Surfaces rely on crisp `1px` low-contrast borders (`outline: #E2E8F0`) and subtle tonal separation (`#FFFFFF` cards on `#F8FAFC` page canvas), paired with whisper-soft ambient shadows on interactive cards and confirmation panels.

## Shapes

Cards and containers use `12px` (`rounded-md`) corners for a friendly, structured feel, while buttons, inputs, and chips use `8px` (`rounded`) corners or full pills (`rounded-full`) for status badges and filter chips.

```yaml
rounded:
  DEFAULT: 8px
  md: 12px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Buttons and filter chips transition background and border colors in `150ms` with `ease-out`, and cards lift subtly on hover.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is clear, encouraging, and student-focused. Use sentence case for descriptions and title case for event titles and primary navigation. Action buttons use direct verb phrases ("View Details", "Register Now", "Go to My Registrations"). Dates use consistent short month formats ("Apr 12, 2025" or "12 Nov").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
