# Boundary Layer Style Guide

A comprehensive design specification for matching the Boundary Layer application styling exactly.

---

## Table of Contents

1. [Color Palette](#color-palette)
2. [Typography](#typography)
3. [Spacing System](#spacing-system)
4. [Components](#components)
5. [Logo & Brand Assets](#logo--brand-assets)
6. [Shadows & Effects](#shadows--effects)
7. [Implementation Reference](#implementation-reference)

---

## Color Palette

### Primary Brand Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Slate** | `#4A5A5E` | rgb(74, 90, 94) | Primary text, navbar/footer background, buttons |
| **Slate Dark** | `#3D4A4E` | rgb(61, 74, 78) | Hover states, darker accents |
| **Slate Light** | `#5A6A6E` | rgb(90, 106, 110) | Secondary text, borders |
| **Cream** | `#F5F5F0` | rgb(245, 245, 240) | Page background |
| **Gold** | `#E9B949` | rgb(233, 185, 73) | Accent, CTAs, active nav states, badges |
| **Gold Hover** | `#d4a73e` | rgb(212, 167, 62) | Gold button hover state |

### Accent Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Green** | `#6AAF6A` | rgb(106, 175, 106) | Success indicators, positive metrics |
| **Blue** | `#6A9EC9` | rgb(106, 158, 201) | Info, links, data visualization |
| **Pink** | `#C97A9E` | rgb(201, 122, 158) | Highlights, data visualization |

### Risk Semantic Colors

| Risk Level | Text Color | Background | Border |
|------------|------------|------------|--------|
| **High** | `#DC2626` (Red-600) | `#FEF2F2` (Red-50) | `#FECACA` (Red-200) |
| **Medium** | `#D97706` (Amber-600) | `#FFFBEB` (Amber-50) | `#FDE68A` (Amber-200) |
| **Low** | `#059669` (Emerald-600) | `#ECFDF5` (Emerald-50) | `#A7F3D0` (Emerald-200) |

### Neutral Grays (Tailwind defaults used)

| Name | Hex | Usage |
|------|-----|-------|
| Gray-100 | `#F3F4F6` | Card borders, dividers |
| Gray-200 | `#E5E7EB` | Nav text (inactive) |
| Gray-300 | `#D1D5DB` | Secondary nav text |
| Gray-400 | `#9CA3AF` | KPI suffixes, ghost buttons |
| Gray-500 | `#6B7280` | Footer copyright |
| Gray-600 | `#4B5563` | Ghost button hover |

### CSS Variables

```css
:root {
  --background: #F5F5F0;
  --foreground: #4A5A5E;
  --font-ibm-plex: 'IBM Plex Sans', system-ui, sans-serif;
}
```

---

## Typography

### Font Family

**Primary Font:** IBM Plex Sans (Google Fonts)

```css
font-family: 'IBM Plex Sans', system-ui, sans-serif;
```

**Font Weights Available:**
- 300 (Light)
- 400 (Regular)
- 500 (Medium)
- 600 (SemiBold)
- 700 (Bold)

**Google Fonts Import:**
```html
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

**Next.js Implementation:**
```typescript
import { IBM_Plex_Sans } from "next/font/google";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-ibm-plex",
  weight: ["300", "400", "500", "600", "700"],
});
```

### Type Scale

| Name | Size | Line Height | Weight | Usage |
|------|------|-------------|--------|-------|
| **Page Title** | 28px (1.75rem) | 1.2 | 600 | Main page headings (h1) |
| **Section Heading** | 16px (1rem) | 1.25 | 600 | Section headers (h2) |
| **Card Label** | 13px (0.8125rem) | 1.3 | 500 | Card titles, tab labels (h3, h4) |
| **Body** | 14px (0.875rem) | 1.45 | 400 | Default body text |
| **Body Small** | 13px (0.8125rem) | 1.4 | 400 | Secondary body text |
| **Meta** | 12px (0.75rem) | 1.35 | 400 | Timestamps, metadata |
| **KPI** | 40px (2.5rem) | 1 | 700 | Large metric numbers |
| **KPI Suffix** | 16px (1rem) | 1 | 400 | Units after KPI values |

### Typography CSS

```css
body {
  color: #4A5A5E;
  background: #F5F5F0;
  font-family: 'IBM Plex Sans', system-ui, sans-serif;
  font-size: 0.875rem;
  line-height: 1.45;
  font-weight: 400;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

h1 {
  font-size: 1.75rem;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

h2 {
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: 0;
}

h3, h4 {
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1.3;
}
```

---

## Spacing System

### Base Spacing Scale (Tailwind + Custom)

| Class | Value | Pixels |
|-------|-------|--------|
| 0.5 | 0.125rem | 2px |
| 1 | 0.25rem | 4px |
| 1.5 | 0.375rem | 6px |
| 2 | 0.5rem | 8px |
| 3 | 0.75rem | 12px |
| 4 | 1rem | 16px |
| **4.5** | 1.125rem | 18px (custom) |
| 5 | 1.25rem | 20px |
| **5.5** | 1.375rem | 22px (custom) |
| 6 | 1.5rem | 24px |
| **7** | 1.75rem | 28px (custom) |
| 8 | 2rem | 32px |

### Container

- Max width: `max-w-6xl` (72rem / 1152px)
- Horizontal padding: `px-6 lg:px-8` (24px, 32px on large screens)

---

## Components

### Cards

**Executive Card:**
```css
.exec-card {
  background: white;
  border-radius: 0.375rem; /* 6px */
  border: 1px solid #F3F4F6; /* gray-100 */
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.03);
}
```

**Card Hover Shadow:**
```css
box-shadow: 0 2px 4px 0 rgb(0 0 0 / 0.05);
```

### Section Headers

```css
.section-header {
  padding: 1rem 1.25rem; /* py-4 px-5 */
  border-bottom: 1px solid #F3F4F6;
}

.section-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #4A5A5E;
  letter-spacing: 0.025em;
}
```

### Risk Badges

**High Risk:**
```css
.badge-high {
  background: #FEF2F2;
  color: #DC2626;
  border: 1px solid #FECACA;
  font-weight: 600;
}
```

**Medium Risk:**
```css
.badge-medium {
  background: #FFFBEB;
  color: #D97706;
  border: 1px solid #FDE68A;
}
```

**Low Risk:**
```css
.badge-low {
  background: #ECFDF5;
  color: #059669;
  border: 1px solid #A7F3D0;
}
```

### Buttons

**Primary Button (Gold):**
```css
.btn-primary {
  background: #E9B949;
  color: #4A5A5E;
  padding: 0.375rem 1rem; /* py-1.5 px-4 */
  border-radius: 0.25rem;
  font-size: 0.875rem;
  font-weight: 500;
  transition: background-color 150ms;
}

.btn-primary:hover {
  background: #d4a73e;
}
```

**Ghost Button:**
```css
.btn-ghost {
  font-size: 0.75rem;
  color: #9CA3AF;
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
  transition: all 150ms;
}

.btn-ghost:hover {
  color: #4B5563;
  background: #F9FAFB;
}
```

**Destructive Button:**
```css
.btn-destructive {
  font-size: 0.75rem;
  color: #9CA3AF;
  transition: color 150ms;
}

.btn-destructive:hover {
  color: #DC2626;
}
```

### KPI Display

```css
.kpi-value {
  font-size: 2.5rem;
  line-height: 1;
  font-weight: 700;
  color: #4A5A5E;
}

.kpi-suffix {
  font-size: 1rem;
  line-height: 1;
  font-weight: 400;
  color: #9CA3AF;
  margin-left: 0.125rem;
}
```

### Navbar

```css
nav {
  background: #4A5A5E;
  color: white;
  height: 3.5rem; /* h-14 / 56px */
}

nav a {
  font-size: 0.875rem;
  font-weight: 500;
  color: #E5E7EB; /* gray-200 */
  transition: color 150ms;
}

nav a:hover,
nav a.active {
  color: #E9B949; /* gold */
}

/* Role badge in navbar */
.role-badge {
  padding: 0.125rem 0.5rem;
  background: #E9B949;
  color: #4A5A5E;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: 500;
}
```

### Footer

```css
footer {
  background: #4A5A5E;
  color: white;
  padding: 1rem 0; /* py-4 */
  margin-top: auto;
}

footer p {
  font-size: 0.75rem; /* text-xs */
  color: #9CA3AF; /* gray-400 */
  text-align: center;
}

footer .label {
  font-weight: 500;
  color: #D1D5DB; /* gray-300 */
}

footer .copyright {
  font-size: 11px;
  color: #6B7280; /* gray-500 */
}
```

---

## Logo & Brand Assets

### Logo Files

| File | Description | Dimensions |
|------|-------------|------------|
| `bllogo1grey.png` | Horizontal logo with wordmark | Use at 140x32px |
| `bllogocenteredgrey.png` | Stacked/centered logo | Square format |

### Logo Description

The Boundary Layer logo consists of:
- A circular icon with flowing wave/layer lines inside
- "BOUNDARY LAYER" wordmark in bold, wide-tracking sans-serif
- Primary color: Slate (#4A5A5E) or white (inverted)

### Logo Usage in Navbar

```jsx
<Image
  src="/bllogo1grey.png"
  alt="Boundary Layer"
  width={140}
  height={32}
  className="brightness-0 invert" // Makes logo white on dark background
/>
```

### Logo on Dark Backgrounds

Apply CSS filter to invert the slate-colored logo to white:
```css
.logo-inverted {
  filter: brightness(0) invert(1);
}
```

---

## Shadows & Effects

### Box Shadows

| Name | Value | Usage |
|------|-------|-------|
| **Card** | `0 1px 2px 0 rgb(0 0 0 / 0.03)` | Default card state |
| **Card Hover** | `0 2px 4px 0 rgb(0 0 0 / 0.05)` | Card hover state |

### Border Radius

| Name | Value | Usage |
|------|-------|-------|
| **Card** | 0.375rem (6px) | Cards, modals |
| **Button** | 0.25rem (4px) | Buttons, badges |
| **Badge** | 0.25rem (4px) | Role badges, status pills |

### Transitions

Default transition duration: `150ms`

```css
transition: all 150ms ease;
/* or specific properties */
transition: color 150ms, background-color 150ms;
```

---

## Implementation Reference

### Tailwind Config

```typescript
// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['IBM Plex Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'page-title': ['1.75rem', { lineHeight: '1.2', fontWeight: '600' }],
        'section-heading': ['1rem', { lineHeight: '1.25', fontWeight: '600' }],
        'card-label': ['0.8125rem', { lineHeight: '1.3', fontWeight: '500' }],
        'body': ['0.875rem', { lineHeight: '1.45', fontWeight: '400' }],
        'body-sm': ['0.8125rem', { lineHeight: '1.4', fontWeight: '400' }],
        'meta': ['0.75rem', { lineHeight: '1.35', fontWeight: '400' }],
        'kpi': ['2.5rem', { lineHeight: '1', fontWeight: '700' }],
        'kpi-suffix': ['1rem', { lineHeight: '1', fontWeight: '400' }],
      },
      colors: {
        bl: {
          slate: '#4A5A5E',
          'slate-dark': '#3D4A4E',
          'slate-light': '#5A6A6E',
          cream: '#F5F5F0',
          gold: '#E9B949',
          green: '#6AAF6A',
          blue: '#6A9EC9',
          pink: '#C97A9E',
        },
        risk: {
          high: '#DC2626',
          'high-bg': '#FEF2F2',
          medium: '#D97706',
          'medium-bg': '#FFFBEB',
          low: '#059669',
          'low-bg': '#ECFDF5',
        },
      },
      spacing: {
        '4.5': '1.125rem',
        '5.5': '1.375rem',
        '7': '1.75rem',
      },
      borderRadius: {
        'card': '0.375rem',
      },
      boxShadow: {
        'card': '0 1px 2px 0 rgb(0 0 0 / 0.03)',
        'card-hover': '0 2px 4px 0 rgb(0 0 0 / 0.05)',
      },
    },
  },
  plugins: [],
};

export default config;
```

### Global CSS

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: #F5F5F0;
  --foreground: #4A5A5E;
}

body {
  color: var(--foreground);
  background: var(--background);
  font-family: 'IBM Plex Sans', system-ui, sans-serif;
  font-size: 0.875rem;
  line-height: 1.45;
  font-weight: 400;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

h1 {
  font-size: 1.75rem;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

h2 {
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.25;
}

h3, h4 {
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1.3;
}
```

---

## Design Principles

1. **Executive/Consulting Aesthetic** - Clean, professional, minimal
2. **Muted Color Palette** - Slate-based with gold accents, no bright colors
3. **Subtle Shadows** - Nearly imperceptible, adds depth without distraction
4. **Consistent Typography** - Single font family (IBM Plex Sans) throughout
5. **Risk-Based Semantics** - Red/Amber/Green only for risk indicators
6. **Desktop-First** - Optimized for business/enterprise desktop viewing
7. **Whitespace** - Generous spacing, never cramped

---

## Quick Reference

```
Background:     #F5F5F0 (cream)
Primary Text:   #4A5A5E (slate)
Accent:         #E9B949 (gold)
Font:           IBM Plex Sans
Body Size:      14px
Border Radius:  6px (cards), 4px (buttons)
Max Width:      1152px (72rem)
```
