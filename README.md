# Chrono UI

A premium calendar and scheduling platform built with **Next.js 14**, **FullCalendar**, and **shadcn/ui** — featuring 8 switchable typography styles, a scheduling assistant, and dark mode.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green)

---

## Features

### Calendar
- Week, day, and month views powered by **FullCalendar**
- Drag-and-drop event rescheduling
- Click-to-create events with color picker
- Inline event editing and deletion

### Scheduling Assistant
- Analyzes existing events and finds open time slots
- Configurable session length (45m to 2h)
- Adjustable earliest/latest time boundaries
- One-click booking from available slots

### 8 Typography Styles
Switch between 8 distinct design identities with a single click:

| Style | Fonts | Accent | Vibe |
|-------|-------|--------|------|
| **Obsidian Command** | Libre Caslon + Outfit | Gold | Bloomberg Terminal meets luxury watchmaker |
| **Neon Axiom** | Instrument Serif (italic) + Sans | Neon mint | Stripe meets Tokyo neon |
| **Phosphor Grid** | Bricolage + IBM Plex Mono | Phosphor green | Linear meets CRT terminal |
| **Silk Protocol** | Cormorant Garamond + Plus Jakarta | Terracotta | Private jet concierge minimalism |
| **Aurora Soft** | Poppins | Soft lavender | Notion meets Calm app |
| **Carbon Edge** | Inter | Ice blue | Linear meets Vercel developer tooling |
| **Prism** | Space Grotesk + Poppins | Electric coral | Figma meets Spotify energy |
| **Meridian** | Satoshi | Emerald | Swiss design meets fintech precision |

### Dark Mode
Full dark/light mode support across all 8 typography styles — each with its own carefully tuned color palette.

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + CSS custom properties
- **UI Components:** shadcn/ui (Radix primitives)
- **Calendar:** FullCalendar 6
- **Forms:** React Hook Form + Zod validation
- **Fonts:** Google Fonts (next/font) + local Satoshi + Geist Mono
- **Date/Time:** Luxon, date-fns

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

```bash
git clone https://github.com/Timi953/chrono-ui.git
cd chrono-ui
npm install --legacy-peer-deps
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

---

## Project Structure

```
chrono-ui/
├── app/
│   ├── layout.tsx          # Root layout with font loading (16 fonts)
│   ├── page.tsx            # Calendar + Scheduling Assistant tabs
│   └── globals.css         # 8 typography style definitions
├── components/
│   ├── calendar.tsx        # FullCalendar integration
│   ├── calendar-nav.tsx    # Month/year navigation
│   ├── availability-checker.tsx  # Scheduling assistant
│   ├── typography-switcher.tsx   # 8-style live switcher
│   ├── event-add-form.tsx  # Event creation dialog
│   ├── event-edit-form.tsx # Event editing dialog
│   └── ui/                 # shadcn/ui primitives
├── context/
│   ├── events-context.tsx  # Calendar events state
│   └── typography-context.tsx  # Active typography style
├── styles/
│   └── calendar.css        # FullCalendar custom styling
├── utils/
│   ├── calendar-utils.tsx  # Calendar helper functions
│   └── data.ts             # Sample event data
└── public/
    └── fonts/              # Satoshi woff2 files (bundled)
```

---

## Typography System

The typography system uses CSS custom properties that swap dynamically when you click a style:

```css
.style-aurora {
  --font-display: var(--font-poppins), system-ui, sans-serif;
  --font-body: var(--font-poppins), system-ui, sans-serif;
  --font-mono: var(--font-jetbrains-mono), monospace;
  --heading-weight: 600;
  --label-tracking: 0.06em;
  --style-accent: 260 55% 68%;
}
```

Components use utility classes (`typo-display`, `typo-body`, `typo-label`, `typo-mono`) that reference these variables — so one class change on `<body>` transforms the entire app.

---

## Performance

- **Memoized components** with `React.memo` for FullCalendar render callbacks
- **Stable callbacks** via `useCallback` to prevent unnecessary re-renders
- **Derived state** computed with `useMemo` instead of useEffect+setState
- **Dynamic imports** for heavy components (color picker) with `next/dynamic`
- **Lazy state initialization** for expensive default values
- **Optimized fonts** loaded via `next/font` with `display: swap`

---

## Deploy

Deploy instantly to Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Timi953/chrono-ui)

---

## License

MIT
