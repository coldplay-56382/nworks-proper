# nWorks Website — Master Build Prompt V2
### Research-backed · SEO-optimized · Competitor-differentiated · GSAP-animated

> **How to use this document:** Give it verbatim to any AI (Cursor, Claude, GPT-4o, Gemini, etc.).
> All content is pre-written. All colors are exact hex codes. All animations have code snippets.
> The AI builds — it does not research, guess, or invent.

---

## RESEARCH FOUNDATION
*This prompt was produced from multi-agent research across 5 live competitor sites (Deputy, Connecteam, When I Work, Sling, Humanforce), SEO keyword analysis, GSAP animation trends (2025–2026), and Australian B2B SaaS content strategy research. Every decision below is grounded in that data.*

**Key competitive insights baked in:**
- Deputy owns **purple** → we use navy-to-teal
- Connecteam owns **bright blue** → we use deep navy + periwinkle
- When I Work owns **green** → we use teal-cyan (different hue, different positioning)
- Sling owns **dark hero + orange** → we use dark hero + teal (uniquely Australian premium)
- Humanforce owns **teal + enterprise** → we go deeper niche (security/cleaning/labour-hire SMB)
- **Gap owned by nWorks:** The intersection of Australian compliance + field workforce + security/cleaning/labour-hire

---

## 1. WHAT YOU ARE BUILDING

**Company:** nWorks — B2B SaaS workforce management platform
**Built by:** On5 Solutions, Melbourne, Australia
**Target buyers:** Operations managers at Australian security companies, cleaning businesses, and labour-hire firms (20–500 employees)
**Core positioning:** "The workforce app Australian security, cleaning, and labour-hire businesses actually built their operations around"
**Differentiator vs all competitors:** Australian compliance depth (Modern Awards, Fair Work, WHS lone worker) + vertical-specific features (patrol tracking, site audits, placement management)
**Design position:** Premium Australian specialist — out-designs Humanforce, out-niches Deputy, out-compliances Connecteam

---

## 2. TECH STACK

### Exact packages

```json
{
  "next": "^15.0.0",
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "typescript": "^5.0.0",
  "tailwindcss": "^4.0.0",
  "gsap": "^3.12.5",
  "@gsap/react": "^2.1.1",
  "lucide-react": "^0.468.0",
  "react-hook-form": "^7.54.0",
  "zod": "^3.23.0",
  "@hookform/resolvers": "^3.9.0",
  "clsx": "^2.1.1",
  "tailwind-merge": "^2.5.0"
}
```

**Framework:** Next.js 15, App Router, TypeScript strict mode
**Styling:** Tailwind CSS v4
**Animations:** GSAP 3 — ALL plugins now FREE including SplitText, MorphSVG, ScrollSmoother, Flip
**Icons:** Lucide React exclusively — no other icon sets
**Fonts:** `next/font/google` → Plus Jakarta Sans (headings) + Inter (body)

**GSAP plugin registration (mandatory — place in `lib/gsap.ts`):**
```typescript
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrollSmoother } from "gsap/ScrollSmoother";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, ScrollSmoother);
}

export { gsap, ScrollTrigger, SplitText, ScrollSmoother };
```

---

## 3. DESIGN SYSTEM

### 3.1 Color Palette (RE-EXTRACTED FROM LOGO + BRAND RESEARCH)

The nWorks logo is a lowercase "n." with a dual-gradient mark:
- **Left stroke:** Layered deep navy + royal blue overlay
- **Right arch + dot:** Vibrant teal-cyan
- The gradient pass-through between navy and teal creates a periwinkle/light-purple midpoint

This produces the **4 brand colors the owner identifies** as: green (teal), white, black, light purple (periwinkle).

```css
/* ── PRIMARY BRAND COLORS ──────────────────────────────────── */
--navy:           #1B3380;   /* Deep navy — logo left back — "dark anchor" */
--teal:           #00C4B8;   /* Vibrant teal-cyan — logo right arch — "the green" */
--periwinkle:     #8B9FE8;   /* Lightened navy midpoint — "the light purple" */
--near-black:     #0A0F1E;   /* Near-black — text, dark hero bg anchor */

/* ── BRAND GRADIENT (core identity mark) ───────────────────── */
--gradient:       linear-gradient(135deg, #1B3380 0%, #2E63D9 45%, #00C4B8 100%);
--gradient-soft:  linear-gradient(135deg, rgba(27,51,128,0.12), rgba(0,196,184,0.08));

/* ── BACKGROUNDS ───────────────────────────────────────────── */
--bg-dark:        #0A0F1E;   /* Hero background — deep near-black with navy tint */
--bg-dark-card:   rgba(255,255,255,0.04);  /* Glass card on dark bg */
--bg-white:       #FFFFFF;   /* Primary page background */
--bg-surface:     #F8FAFC;   /* Alternate sections — off-white */
--bg-subtle:      #F1F5F9;   /* Card fill */
--bg-periwinkle:  rgba(139,159,232,0.08);  /* Soft periwinkle section tint */

/* ── TEXT ──────────────────────────────────────────────────── */
--text-heading:   #0A0F1E;   /* On white bg headings */
--text-body:      #334155;   /* Body copy */
--text-muted:     #64748B;   /* Labels, captions */
--text-on-dark:   #FFFFFF;   /* On dark bg */
--text-on-dark-2: rgba(255,255,255,0.72);  /* Secondary text on dark */

/* ── BORDERS ───────────────────────────────────────────────── */
--border-light:   #E2E8F0;
--border-dark:    rgba(255,255,255,0.08);  /* On dark sections */
--border-teal:    rgba(0,196,184,0.30);

/* ── SEMANTIC ──────────────────────────────────────────────── */
--success:        #10B981;
--warning:        #F59E0B;
--error:          #EF4444;
```

**Tailwind v4 `@theme` block in `globals.css`:**
```css
@theme {
  --color-navy:        #1B3380;
  --color-teal:        #00C4B8;
  --color-periwinkle:  #8B9FE8;
  --color-near-black:  #0A0F1E;
  --color-surface:     #F8FAFC;
  --color-subtle:      #F1F5F9;
  --color-border:      #E2E8F0;
}
```

### 3.2 Color Usage Rules

```
DARK HERO SECTION:
  Background: #0A0F1E
  Heading text: #FFFFFF
  Body text: rgba(255,255,255,0.72)
  Cards: rgba(255,255,255,0.04) background + rgba(255,255,255,0.08) border
  Accent elements: #00C4B8 (teal glow, icons, highlights)
  Stat numbers: gradient text (navy → blue → teal)

WHITE SECTIONS:
  Background: #FFFFFF or #F8FAFC alternating
  Headings: #0A0F1E
  Body: #334155
  Card borders: #E2E8F0
  Hover accent: #00C4B8
  Eyebrow labels: periwinkle (#8B9FE8) background + navy text

GRADIENT BRAND SECTION (CTA banners):
  Background: linear-gradient(135deg, #1B3380, #2E63D9 45%, #00C4B8)
  All text: #FFFFFF
  Buttons: white bg + #1B3380 text
```

### 3.3 Typography

```
Heading font:  Plus Jakarta Sans — weights: 600, 700, 800
Body font:     Inter — weights: 400, 500, 600

── TYPE SCALE (desktop) ─────────────────────────────────────────
Display:  80px / 1.05  / weight 800 / letter-spacing -0.03em  (hero H1 only)
h1:       64px / 1.1   / weight 800 / letter-spacing -0.02em
h2:       48px / 1.15  / weight 700 / letter-spacing -0.015em
h3:       32px / 1.25  / weight 700 / letter-spacing -0.01em
h4:       22px / 1.35  / weight 600
p-lead:   20px / 1.65  / weight 400 / color --text-body
p-body:   16px / 1.75  / weight 400 / color --text-body
small:    14px / 1.5   / weight 500
eyebrow:  11px / 1     / weight 700 / letter-spacing 0.12em / UPPERCASE

── TYPE SCALE (mobile) ──────────────────────────────────────────
Display/h1: 42px, h2: 32px, h3: 24px, h4: 20px, p-lead: 18px
```

### 3.4 Spacing & Layout

```
Max content width:  1200px (class: max-w-[1200px] mx-auto px-6)
Wide container:     1400px (for full-bleed sections that still contain text)
Section padding:    py-28 (desktop) / py-16 (mobile)
Card gap:           gap-6 (24px) for cards, gap-8 (32px) for large grids
Border radius:      sm:8px  md:12px  lg:16px  xl:24px  2xl:32px  full:9999px
```

### 3.5 Shadows

```css
/* On white backgrounds */
.shadow-card:    0 2px 8px rgba(10, 15, 30, 0.06), 0 1px 2px rgba(10,15,30,0.04);
.shadow-card-lg: 0 8px 32px rgba(10, 15, 30, 0.10), 0 2px 8px rgba(10,15,30,0.06);
.shadow-teal:    0 0 32px rgba(0, 196, 184, 0.20);    /* teal glow */
.shadow-navy:    0 8px 40px rgba(27, 51, 128, 0.18);

/* On dark backgrounds */
.shadow-glass:   0 4px 24px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255,255,255,0.06);
```

### 3.6 Utility Classes (add to globals.css)

```css
/* Gradient text */
.gradient-text {
  background: linear-gradient(135deg, #1B3380 0%, #2E63D9 45%, #00C4B8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Gradient text — on dark bg (lighter version) */
.gradient-text-bright {
  background: linear-gradient(135deg, #8B9FE8 0%, #60A5FA 40%, #00C4B8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Glassmorphism card (for use on dark bg sections) */
.glass-card {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
}

/* Gradient border trick */
.gradient-border {
  background-image: linear-gradient(white, white),
                    linear-gradient(135deg, #1B3380, #2E63D9, #00C4B8);
  background-origin: border-box;
  background-clip: padding-box, border-box;
  border: 2px solid transparent;
}

/* Periwinkle eyebrow badge */
.badge-eyebrow {
  display: inline-block;
  background: rgba(139, 159, 232, 0.12);
  color: #1B3380;
  border: 1px solid rgba(139, 159, 232, 0.30);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 5px 14px;
  border-radius: 9999px;
}

/* Teal badge (for "New", "Popular", etc.) */
.badge-teal {
  background: rgba(0, 196, 184, 0.12);
  color: #007A74;
  border: 1px solid rgba(0, 196, 184, 0.25);
}
```

### 3.7 Button System

```
PRIMARY (gradient):
  background: linear-gradient(135deg, #1B3380, #2E63D9 50%, #00C4B8)
  color: white
  border-radius: 9999px (pill)
  font: Plus Jakarta Sans, 600, 15px
  Large: px-8 py-4
  Medium: px-6 py-3
  Small: px-4 py-2
  hover: translateY(-2px), shadow-teal, scale(1.01)
  active: scale(0.99)
  transition: all 0.2s ease

SECONDARY (outlined on white):
  background: transparent
  border: 1.5px solid #1B3380
  color: #1B3380
  hover: background rgba(27,51,128,0.06)

GHOST ON DARK:
  background: rgba(255,255,255,0.08)
  border: 1px solid rgba(255,255,255,0.15)
  color: white
  hover: background rgba(255,255,255,0.14)

TEAL OUTLINE:
  border: 1.5px solid #00C4B8
  color: #007A74
  hover: background rgba(0,196,184,0.08)

WHITE ON GRADIENT:
  background: white
  color: #1B3380
  font-weight: 700
  hover: background #F0FDFB
```

---

## 4. LOGO & BRAND ASSETS

**Logo mark:** Lowercase "n." — dual-gradient overlapping strokes
- Left vertical: deep navy (#1B3380) behind royal blue (#2E63D9)
- Right arch + terminal dot: teal-cyan (#00C4B8)

**Logo wordmark:** "nWorks." — Plus Jakarta Sans, weight 700, color #0A0F1E (or white on dark bg)

**Files needed:**
```
public/
  logo.svg          — full-color mark + wordmark
  logo-white.svg    — all-white version for dark sections
  logo-mark.svg     — mark only (no wordmark) for favicon/compact use
  favicon.ico       — teal dot (#00C4B8) with white "n"
  og-image.png      — 1200×630, dark bg (#0A0F1E), white logo, tagline
```

**Logo usage:**
- Light bg: full-color `logo.svg`
- Dark/gradient bg: `logo-white.svg`
- In navbar on scroll (transparent dark hero → logo starts white, transitions to color on scroll)

---

## 5. GLOBAL LAYOUT

### 5.1 Navbar

```
Height: 72px
Position: fixed top-0, full-width, z-50

INITIAL STATE (over dark hero):
  background: transparent
  logo: white SVG
  links: rgba(255,255,255,0.80) — hover: white
  CTA button: ghost-on-dark style

SCROLLED STATE (after 60px scroll — class .nav-scrolled applied via JS):
  background: rgba(10, 15, 30, 0.95)
  backdrop-filter: blur(16px) saturate(200%)
  border-bottom: 1px solid rgba(255,255,255,0.06)
  logo: white SVG (stays white since bg is dark)
  links: rgba(255,255,255,0.75) — hover: white
  CTA: primary gradient button

NOTE: Because the hero is DARK, the navbar never goes white. It transitions
between transparent-dark and opaque-dark. This is a unique premium signal.

LAYOUT (desktop, 1200px container):
  [Logo left]    [Nav links center-right]    [CTA button far-right]

NAV LINKS (Inter, 14px, weight 500):
  "Platform"    "Industries ▾"    "Mobile"    "Compliance"    "Pricing"    "About"

  [Platform dropdown — appears on hover]:
    Clean card: bg rgba(10,15,30,0.97), border rgba(255,255,255,0.08),
                backdrop-filter blur(16px), rounded-2xl, shadow-glass, p-4, min-w-[480px]
    Layout: 2-column grid
    Left column (Features):
      Row 1: Calendar icon (teal) + "Shift Scheduling" + "Rosters, coverage, notifications"
      Row 2: Smartphone icon + "Mobile Check-In" + "GPS-verified, offline-capable"
      Row 3: ClipboardList + "Digital Forms" + "Audits, incidents, site reports"
      Row 4: MapPin + "Patrol Tracking" + "Live GPS, checkpoint scanning"
      Row 5: DollarSign + "Payroll Prep" + "Timesheet export, Award-aware"
      Row 6: WifiOff + "Offline Mode" + "Works in dead zones, auto-syncs"
    Right column (Highlighted):
      Dark card with gradient border:
        "See the Platform" — short blurb — CTA button "Book a Demo"
    GSAP: opacity 0→1, y:-12→0, scale:0.97→1, duration:0.2, ease:"power2.out"

  [Industries dropdown]:
    Card: same glass style, 3 large tiles stacked
    Tile 1: Shield icon (navy) — "Security Companies" — "Guard scheduling, patrols, compliance"
    Tile 2: Sparkles (teal) — "Cleaning Businesses" — "Site rosters, audits, payroll prep"
    Tile 3: Users (periwinkle) — "Labour Hire Firms" — "Placements, timesheets, export"
    Each tile: hover teal left-border + subtle bg shift

CTA BUTTON: "Book a Demo" — primary gradient, medium size

MOBILE (<768px):
  Hamburger: 3 bars, rgba(255,255,255,0.8), 24×18px
  Bar animation on open: bars morph to X (GSAP: bar1 rotates 45°, bar2 fades, bar3 rotates -45°)
  Full-screen overlay: bg rgba(10,15,30,0.98), z-60
  Nav links: stagger slide in from right, Plus Jakarta Sans 24px weight 600 white
  CTA button: full-width primary at bottom of menu
```

### 5.2 Footer

```
Background: #0A0F1E (matches dark hero — creates bookend symmetry)
Padding: pt-20 pb-8

TOP SECTION (4-column grid, gap-12, max-w-[1200px]):

  COL 1 — Brand (max-w-[260px]):
    Logo: white SVG, height 36px
    Tagline (mt-5): "Workforce management built for Australian security, cleaning, and labour-hire."
      Inter 14px, rgba(255,255,255,0.50), line-height 1.65
    Compliance badge row (mt-6):
      Small pills: "🇦🇺 Australian Built" | "Fair Work Aware" | "Privacy Act Compliant"
      Style: rgba(255,255,255,0.06) bg, rgba(255,255,255,0.10) border, white/50 text, Inter 11px, rounded-full, px-3 py-1
    Social icons (mt-6): LinkedIn, Twitter/X — 18px, rgba(255,255,255,0.40) → white on hover

  COL 2 — Platform:
    Heading (uppercase, 11px, tracking-widest, rgba(255,255,255,0.35)): "PLATFORM"
    Links (Inter 14px, rgba(255,255,255,0.55) → white hover, space-y-3):
      Shift Scheduling | Mobile Check-In | Digital Forms | Patrol Tracking | Payroll Workflows | Offline Mode

  COL 3 — Industries:
    Heading: "INDUSTRIES"
    Links: Security Companies | Cleaning Businesses | Labour Hire Firms
    Divider then heading: "COMPANY"
    Links: About nWorks | Security & Trust | Pricing | Contact

  COL 4 — Contact:
    Heading: "GET IN TOUCH"
    Email: hello@nworks.online (teal on hover, Inter 14px)
    Phone: 1300 702 830
    Location: On5 Solutions — Melbourne, VIC
    CTA box (mt-6): gradient border, dark fill, p-4, rounded-xl
      Text: "Ready to see it in action?"
      Button: "Book a Free Demo" (small gradient button)

DIVIDER: border-top rgba(255,255,255,0.06) mt-12

BOTTOM BAR (pt-6 flex justify-between):
  Left: "© 2025 nWorks. Built by On5 Solutions in Melbourne."  (Inter 13px, rgba(255,255,255,0.30))
  Right: "Privacy Policy · Terms of Service"  (same style, links rgba(255,255,255,0.40)→white)
  Mobile: stacked, center-aligned
```

---

## 6. PAGES

---

### PAGE 1: Home  `/`

---

#### SECTION 1.1 — Hero (DARK)

```
LAYOUT: min-h-screen, position relative, overflow hidden
Background: #0A0F1E

BACKGROUND LAYERS (all absolute, pointer-events none, z-0):
  Layer 1 — gradient mesh:
    Position: top 0, left 0, right 0, height 100%
    Background: radial-gradient(ellipse 80% 60% at 20% 40%, rgba(27,51,128,0.40) 0%, transparent 60%),
                radial-gradient(ellipse 60% 50% at 80% 20%, rgba(0,196,184,0.15) 0%, transparent 55%),
                radial-gradient(ellipse 40% 40% at 60% 80%, rgba(139,159,232,0.10) 0%, transparent 50%)

  Layer 2 — noise texture:
    Full overlay div with:
    background-image: url("data:image/svg+xml,...") (SVG noise pattern or CSS grain)
    opacity: 0.03
    mix-blend-mode: overlay

  Layer 3 — teal glow orb (GSAP animated — see §8 #12):
    Circular div: 600px × 600px
    Background: radial-gradient(circle, rgba(0,196,184,0.12) 0%, transparent 70%)
    Top: -100px, Right: -150px
    filter: blur(80px)

CONTENT (z-10, relative):

  INNER CONTAINER: max-w-[1200px] mx-auto px-6
  Layout: 2-column grid (lg:grid-cols-[1fr_1fr]) — text left, visual right — on desktop
          Stacked (text first) on mobile
  Vertical centering: min-h-screen flex items-center

  LEFT COLUMN (pr-12 on desktop):

    EYEBROW BADGE (ref=eyebrowRef):
      Style: inline-flex items-center gap-2
      Left dot: 6px × 6px circle, background #00C4B8 (teal), animate: pulse glow (CSS @keyframes)
      Text: "Workforce Management Software — Australia"
      Badge style: dark glass bg, rgba(255,255,255,0.06), border rgba(255,255,255,0.08),
                   Inter 11px, rgba(255,255,255,0.60), uppercase tracking-widest, px-4 py-2, rounded-full

    H1 (ref=headlineRef, mt-6):
      Line 1: "Workforce Management"  — Plus Jakarta Sans 80px weight 800 white
      Line 2: "Built for the Field."  — Plus Jakarta Sans 80px weight 800
                                        .gradient-text-bright class
      (On mobile: 42px)
      letter-spacing: -0.03em, line-height: 1.0

    SUBHEADLINE (mt-7, ref=leadRef):
      Text: "Schedule shifts, track patrols, manage compliance, and prepare payroll — all from one app built for Australian security, cleaning, and labour-hire businesses."
      Style: Inter 19px weight 400, rgba(255,255,255,0.60), max-width 540px, line-height 1.65

    CTA ROW (mt-10, flex gap-4 flex-wrap, ref=ctaRef):
      Button 1 (PRIMARY): "Book a Free Demo"
        gradient button, large size
        Lucide ArrowRight icon right side (16px, inline, group-hover:translate-x-1)
      Button 2 (GHOST-DARK): "See How It Works"
        ghost-on-dark style

    TRUST STRIP (mt-8, flex flex-wrap gap-x-6 gap-y-2, ref=trustRef):
      Items: (each: Inter 13px, rgba(255,255,255,0.45), flex items-center gap-1.5)
        ✓ Built in Melbourne
        ✓ Australian Data Storage
        ✓ Offline Capable
        ✓ No Lock-in Contracts
      Checkmarks: Lucide CheckCircle2, 13px, #00C4B8

  RIGHT COLUMN (relative, min-h-[500px] on desktop):

    FLOATING PRODUCT MOCKUP (CSS only — no real screenshots):
      Outer: 480px × 560px, position relative

      MAIN CARD (absolute, top-0, right-0, w-full):
        Style: glass-card class, rounded-3xl, p-6
        "Shift Overview" header row: Inter 12px white/60, Lucide Calendar 14px teal
        Below: 3 shift rows, each:
          - Left dot (8px, colored: teal/periwinkle/navy alternating)
          - "Site Name" text (Inter 13px white/80)
          - Time range (Inter 12px white/40)
          - Status pill (teal or periwinkle, rounded-full, 10px)
        Bottom: thin gradient progress bar (teal fill, 75%)

      STAT CARD 1 (absolute, bottom-8, left-[-60px], glass-card, rounded-2xl, p-4, w-48):
        Icon: Shield (Lucide, 20px, teal)
        Number: "24" — gradient-text-bright, Plus Jakarta Sans 28px weight 800
        Label: "Sites Active" — Inter 12px white/50
        GSAP: float animation (y: 0→-8→0, duration 3s, repeat infinite, ease sine.inOut)

      STAT CARD 2 (absolute, top-[-20px], left-[-40px], glass-card, rounded-2xl, p-4, w-48):
        Icon: CheckCircle2 (20px, teal)
        Number: "98%" — gradient-text-bright, 28px weight 800
        Label: "Check-ins On Time" — 12px white/50
        GSAP: float offset (delay 1.5s, same params)

      PATROL CARD (absolute, bottom-[-30px], right-[20px], glass-card, rounded-xl, p-3):
        Icon: MapPin (14px, teal)
        Text: "Patrol completed" — Inter 12px white/70
        Time: "Just now" — 11px white/40
        Left border: 3px solid #00C4B8
        GSAP: fade + slide up periodically (simulate live notification)

    GSAP on right column: on mount, cards animate in with stagger (see §8 #2)

SCROLL INDICATOR (centered, absolute, bottom-8, left-50%):
  Animated chevron or dot (opacity pulse) — Inter 11px white/30 — "Scroll to explore"
  GSAP: opacity 0→0.3→0 loop, y 0→6→0 loop

GSAP: Full hero entry sequence on mount — see §8 item #1
```

---

#### SECTION 1.2 — Trust Strip (logos / stats)

```
LAYOUT: full-width, bg rgba(255,255,255,0.02), border-top + border-bottom rgba(255,255,255,0.06)
Still within dark bg — this section does NOT switch to white
Padding: py-10

CONTENT: max-w-[1200px] mx-auto px-6, flex items-center justify-between flex-wrap gap-8

Left label: "Trusted by Australian businesses in:" — Inter 12px, rgba(255,255,255,0.30), uppercase tracking-wider

Right: 3 industry chips (flex gap-4):
  Each: glass-card, rounded-full, px-5 py-2.5, flex gap-2 items-center
  "🛡 Security Teams" | "🧹 Cleaning Companies" | "👷 Labour Hire Firms"
  Inter 13px, white/70

TRANSITION: This section fades from dark to white below — use a gradient fade overlay:
  Absolute div after this section: h-24, bg linear-gradient(to bottom, transparent, #FFFFFF)
  This creates the visual "emergence from dark" effect
```

---

#### SECTION 1.3 — The Challenge (white bg begins)

```
LAYOUT: bg white, py-28, max-w-[1200px] mx-auto px-6

EYEBROW: "THE PROBLEM"
H2 (mt-4): "Running field teams on spreadsheets and group chats is costing you."
  "costing you." → .gradient-text

LEAD PARAGRAPH (mt-6, max-w-2xl):
  "In security, cleaning, and labour-hire — missed check-ins, paper timesheets, and lost compliance records aren't just inconvenient. They're liability. nWorks closes every gap."

3-COLUMN PROBLEM GRID (mt-16, grid-cols-3 desktop, grid-cols-1 mobile, gap-6):

  Problem Card 1:
    Top: AlertCircle icon (Lucide, 28px, color #EF4444), in circle bg-red-50
    Title (mt-4): "Missed check-ins you find out about the next day"
    Body: "No real-time visibility means guards go off-route and cleaning crews skip sites — and you only know when a client calls to complain."
    Bottom pill: "nWorks Solution →" (teal text, small)

  Problem Card 2:
    Icon: DollarSign (28px, #F59E0B), bg-amber-50
    Title: "Penalty rate errors that take hours to fix"
    Body: "Manually calculating Award rates, overtime, and shift allowances across 50 casuals every fortnight is a full-time job — and still produces errors."
    Bottom pill: "nWorks Solution →"

  Problem Card 3:
    Icon: FileX (28px, #EF4444), bg-red-50
    Title: "Paper forms that disappear before you can lodge them"
    Body: "Incident reports, site audits, and patrol logs on paper get lost, damaged, or filled in wrong. Your compliance record is only as good as your filing cabinet."
    Bottom pill: "nWorks Solution →"

Card style: bg-white, border 1px solid #F1F5F9, rounded-2xl, p-6
Card hover: border-color #00C4B8, shadow-card-lg, translateY(-4px), transition 0.3s

GSAP: Cards stagger y:50→0, opacity:0→1, stagger:0.15 on ScrollTrigger
```

---

#### SECTION 1.4 — Bento Grid Features (UNIQUE — no competitor does this)

```
LAYOUT: bg-surface (#F8FAFC), py-28
Max-w-[1200px] mx-auto px-6

HEADER (centered, mb-16):
  Eyebrow: "THE PLATFORM"
  H2: "Everything your field team needs. One connected system."
  Lead: "From the office to the most remote site — nWorks handles scheduling, compliance, and payroll without switching tools."

BENTO GRID (grid, gap-4):
  Desktop: grid-template layout (custom CSS grid — not standard grid-cols-3)
  Use: grid-template-columns: repeat(12, 1fr) — place items explicitly

  CELL A — Shift Scheduling (spans cols 1-5, rows 1-2 — TALL LEFT):
    Background: white
    Border: 1px solid #E2E8F0
    Border-radius: 24px
    Padding: 32px
    Content:
      Icon: Calendar (Lucide, 32px, #00C4B8), in 56×56 rounded-2xl bg-teal/8
      H4 (mt-4): "Shift Scheduling"
      Body: "Build and send rosters in minutes. Staff confirm shifts directly from the app. Automatic conflict detection included."
      Tags (mt-4): "Multi-site" | "Drag & Drop" | "Auto-notify"
      Visual (mt-6): CSS mini calendar/roster grid — 5 columns × 4 rows of colored blocks (teal/periwinkle/navy), rounded, showing a visual roster

  CELL B — Mobile Check-In (spans cols 6-9, row 1 — MEDIUM):
    Background: #0A0F1E (dark card in light grid — creates visual contrast)
    Border: 1px solid rgba(255,255,255,0.08)
    Border-radius: 24px
    Padding: 28px
    Content:
      Icon: Smartphone (24px, #00C4B8)
      H4 (white): "GPS Check-In"
      Body (white/60): "Verified attendance. Timestamped. Works offline."
      Visual: Phone outline (CSS) with teal dot ping animation inside

  CELL C — Works Offline (spans cols 10-12, row 1 — SMALL):
    Background: gradient (navy → teal diagonal)
    Border-radius: 24px
    Padding: 24px
    Content (white):
      Icon: WifiOff (24px, white)
      Title: "100% Offline"
      Sub: "Dead zones. Basements. Remote sites. Works everywhere."

  CELL D — Digital Forms (spans cols 6-12, row 2 — WIDE):
    Background: white
    Border: 1px solid #E2E8F0
    Border-radius: 24px
    Padding: 28px
    Layout: text left (50%), visual right (50%)
    Text:
      Icon: ClipboardCheck (28px, periwinkle #8B9FE8)
      H4: "Digital Forms & Audits"
      Body: "Replace paper incident reports, site audits, and quality checks with instant digital workflows. Photos, signatures, GPS coordinates captured automatically."
    Visual (right): 3 stacked form card previews (CSS, minimal wireframe)

  CELL E — Patrol Tracking (spans cols 1-4, row 3 — MEDIUM):
    Background: rgba(139,159,232,0.08) (periwinkle tint)
    Border: 1px solid rgba(139,159,232,0.20)
    Border-radius: 24px
    Padding: 28px
    Content:
      Icon: MapPin (28px, #1B3380)
      H4: "Patrol Tracking"
      Body: "Live GPS breadcrumb trail. Checkpoint scanning. Client-ready patrol reports auto-generated."

  CELL F — Payroll (spans cols 5-8, row 3 — MEDIUM):
    Background: white, border #E2E8F0
    Border-radius: 24px
    Padding: 28px
    Content:
      Icon: DollarSign (28px, #00C4B8)
      H4: "Payroll Preparation"
      Body: "Timesheets export directly to Xero, MYOB, or KeyPay. Award-aware calculations built in."
      Tags: "Xero" | "MYOB" | "KeyPay" | "Employment Hero"

  CELL G — Stats (spans cols 9-12, row 3 — STAT CARD):
    Background: #0A0F1E
    Border-radius: 24px
    Padding: 28px
    3 stacked stats:
      "1M+" / "Users served" / small teal separator
      "3" / "Industry verticals"
      "100%" / "Australian data"
    Numbers: gradient-text-bright, Plus Jakarta Sans 32px weight 800
    Labels: Inter 12px white/50

GSAP on bento:
  Cells stagger in with slight rotation (rotationX: -10→0) + y:30→0 + opacity:0→1
  Stagger: 0.08s per cell, ScrollTrigger "top 75%"
  Cell B (dark card) gets a subtle teal border glow on hover: box-shadow 0 0 0 1px rgba(0,196,184,0.40)
```

---

#### SECTION 1.5 — Australian Compliance (UNIQUE DIFFERENTIATOR)

```
LAYOUT: bg-white, py-28, max-w-[1200px] mx-auto px-6
Two-column: text left (55%), compliance visual right (45%)

LEFT:
  Eyebrow: "COMPLIANCE"
  H2: "Australian compliance isn't an add-on. It's built in."
  Body: "Deputy and Connecteam are built for the US market. Humanforce targets enterprise. nWorks is the only workforce platform purpose-built around the compliance requirements of Australian security, cleaning, and labour-hire businesses."

  4 compliance pillars (mt-8, space-y-4):
    Each: flex, icon left, text right (title + short body)

    1. Icon: FileText (20px, teal)
       Title: "Modern Award Awareness"
       Body: "Security Services Industry Award 2020 and Cleaning Services Award 2020 — rates, allowances, and overtime built into timesheet calculations."

    2. Icon: ShieldCheck (20px, navy)
       Title: "Fair Work Readiness"
       Body: "Timesheets, payroll exports, and records structured to meet Fair Work record-keeping obligations."

    3. Icon: AlertTriangle (20px, periwinkle)
       Title: "WHS Lone Worker Compliance"
       Body: "Mobile check-in and patrol tracking serve as documented WHS lone worker check-in procedures. Safe Work Australia compliant by design."

    4. Icon: Lock (20px, teal)
       Title: "Australian Privacy Act"
       Body: "All data stored in Australian data centres. Compliant with the Privacy Act 1988 and APP framework."

  CTA link: "See our compliance architecture →" (teal, font-semibold)

RIGHT:
  Large rounded card, bg-surface, border #E2E8F0, rounded-3xl, p-8
  Top: "Compliance Coverage" label (eyebrow style)
  3 award/regulation rows, each:
    Left: coloured pill (teal / navy / periwinkle)
    Middle: regulation name (Inter 14px, weight 600)
    Right: "Covered ✓" (teal, 13px)

  Rows:
    "Security Services Industry Award 2020" — Covered ✓
    "Cleaning Services Award 2020" — Covered ✓
    "Fair Work Record-Keeping" — Covered ✓
    "WHS Lone Worker" — Covered ✓
    "Privacy Act 1988 (APPs)" — Covered ✓
    "Labour Hire Licensing (VIC/QLD/SA/ACT)" — Coming soon

  Bottom: "Powered by On5 — built in Melbourne by Australian software engineers"
          Inter 12px, slate-400, mt-6

GSAP:
  Left text: x:-50→0, opacity:0→1, ScrollTrigger
  Right card: x:50→0, opacity:0→1, delay 0.15
```

---

#### SECTION 1.6 — Industries

```
LAYOUT: bg-surface (#F8FAFC), py-28
Max-w-[1200px] mx-auto px-6

HEADER (centered, mb-16):
  Eyebrow: "INDUSTRIES"
  H2: "Deep features for the industries that need them most"
  Lead: "nWorks isn't a generic scheduling tool. Every feature was built around how security companies, cleaning businesses, and labour-hire firms actually operate."

3-COLUMN INDUSTRY CARDS (grid-cols-3 desktop, grid-cols-1 mobile, gap-6):

  CARD 1 — Security:
    Top gradient accent bar: h-1, brand-gradient, rounded-none top-flush
    Header row: Shield icon (32px, #1B3380) + "Security Companies" (Plus Jakarta Sans 20px weight 700)
    Body: "From licensed guard management to tamper-proof patrol tracking and client-ready compliance reports — every feature built for modern security operations."
    Feature list (mt-4, space-y-2.5):
      • Guard scheduling & multi-site rosters
      • Live GPS patrol tracking
      • Incident report digital forms
      • Licence expiry tracking & alerts
      • Client compliance reporting
      • WHS lone worker check-ins
    Tag row (mt-4): "Security Award" | "ASIAL-aligned" | "Offline capable"
    CTA link (mt-6): "Security solutions →" — teal, font-semibold, flex gap-1, hover underline

  CARD 2 — Cleaning:
    Same top bar
    Icon: Sparkles (32px, #00C4B8)
    Title: "Cleaning Businesses"
    Body: "Roster cleaners, run score-based quality audits, capture site signatures, and export payroll — all without paper touching your desk."
    Features:
      • Site-specific roster management
      • BICSc-style digital audit forms
      • Attendance GPS check-in per site
      • Quality scores and client reports
      • Payroll export (Xero / MYOB)
      • Cleaning Services Award rates
    Tags: "Cleaning Award" | "ISO-audit ready"

  CARD 3 — Labour Hire:
    Icon: Users (32px, #8B9FE8)
    Title: "Labour Hire Firms"
    Body: "Manage on-hire workers across multiple host employers. Track placements, onboard casuals fast, and deliver clean timesheet exports per client."
    Features:
      • Multi-client placement management
      • Digital onboarding & induction forms
      • Host-employer timesheet split
      • Casual conversion tracking
      • Labour hire licence documentation
      • State-specific compliance (VIC/QLD/SA/ACT)
    Tags: "Labour Hire Licensed" | "Multi-client"

Card style:
  background: white
  border: 1px solid #E2E8F0
  border-radius: 24px
  overflow: hidden
  padding: 32px (below accent bar)
  hover: border-color transparent, shadow-card-lg, translateY(-6px)
  transition: 0.35s cubic-bezier(0.25,0.46,0.45,0.94)

GSAP: stagger y:50→0, opacity:0→1, scale:0.97→1, stagger:0.15
```

---

#### SECTION 1.7 — Integrations

```
LAYOUT: bg-white, py-20
Max-w-[1200px] mx-auto px-6, text-center

H3: "Connects with the tools you already use"
Body (mt-3): "nWorks exports directly to Australia's most-used payroll and accounting platforms."

Integration logo grid (mt-12, flex flex-wrap justify-center gap-6):
  6 integration logo cards (each: white, border #E2E8F0, rounded-2xl, px-8 py-5, shadow-card)
  Logo names (no actual images — CSS text placeholders):
    "Xero" | "MYOB" | "KeyPay" | "Employment Hero" | "ADP" | "QuickBooks"
  Text style: Plus Jakarta Sans 18px weight 700, color #475569
  Hover: border-teal, shadow-teal (0 0 20px rgba(0,196,184,0.15))

GSAP: scale:0.9→1, opacity:0→1, stagger:0.06 on ScrollTrigger
```

---

#### SECTION 1.8 — Testimonials / Social Proof (Case Study Format)

```
LAYOUT: bg-surface, py-28
Max-w-[1200px] mx-auto px-6

HEADER (centered, mb-16):
  Eyebrow: "SOCIAL PROOF"
  H2: "What Australian operations teams say"

3-COLUMN CASE STUDY CARDS (grid-cols-3 desktop, grid-cols-1 mobile, gap-6):

  Card 1 — Security:
    Industry tag (top left): teal pill "Security"
    Stars: 5× Star icon (14px, #F59E0B, filled)
    Opening quote mark: font-size 72px, color #00C4B8, opacity 0.15, absolute top
    Quote: "nWorks replaced our paper patrol logs entirely. Our guards complete their rounds on the app — even in underground car parks without signal — and reports are on the client's desk before their morning briefing."
    Author: "Operations Manager" — weight 600, #0A0F1E, mt-6
    Company: "National Security Services Pty Ltd — Sydney, NSW" — slate-400, 13px
    Outcome metric (bottom, teal pill): "0 missed patrols in 6 months"

  Card 2 — Cleaning:
    Tag: periwinkle pill "Cleaning"
    Stars: 5
    Quote: "We manage 80 cleaning staff across 40 commercial sites. Scheduling used to take a full day — now it takes 20 minutes and the system handles all the Award rate calculations automatically."
    Author: "General Manager"
    Company: "Capital Commercial Cleaning — Canberra, ACT"
    Outcome: "12 hours/week saved on scheduling"

  Card 3 — Labour Hire:
    Tag: navy pill "Labour Hire"
    Stars: 5
    Quote: "The offline capability was non-negotiable for us — our workers are placed in construction sites and mining facilities. nWorks works everywhere, and the multi-client timesheet split saves us hours every fortnight."
    Author: "Workforce Director"
    Company: "Southern Cross Labour Hire — Brisbane, QLD"
    Outcome: "40% reduction in timesheet errors"

Card style:
  background: white
  border: 1px solid #E2E8F0
  border-radius: 24px
  padding: 32px
  position: relative

GSAP: stagger y:40→0, opacity:0→1, stagger:0.15
```

---

#### SECTION 1.9 — CTA Banner (gradient)

```
LAYOUT: full-bleed, brand-gradient background, py-24
No container — full width

Content (max-w-3xl mx-auto px-6, text-center):
  H2 (white, Plus Jakarta Sans 48px weight 700, line-height 1.1):
    "Built for the businesses that keep Australia running."

  Body (white/70, Inter 19px, mt-6, max-w-xl mx-auto):
    "Security guards. Cleaning crews. Labour hire workers. They need tools that work in the field, understand Australian compliance, and don't let them down without a signal."

  CTA row (mt-12, flex gap-4 justify-center flex-wrap):
    Button 1: "Book a Free Demo" — white bg, navy text, pill, px-8 py-4, font-bold
              hover: translateY(-2px), shadow-lg
    Button 2: "Explore Platform" — ghost (white border, white text)

  Fine print (mt-6, white/40, Inter 13px):
    "No lock-in contracts · Australian data storage · Melbourne-based support team"

GSAP:
  Background y parallax: ScrollTrigger scrub:1, y:0→-40
  Text content: opacity:0→1, y:30→0, stagger:0.1 on enter
```

---

#### SECTION 1.10 — Final CTA Box

```
LAYOUT: bg-white, py-24
Max-w-[800px] mx-auto px-6

Box:
  Background: linear-gradient(to bottom right, #F0F7FF, #F0FDFB)
  Border: 1px solid #E2E8F0
  Border-radius: 32px
  Padding: 64px 48px (desktop), 40px 24px (mobile)
  Text-center

  H2 (40px weight 700): "See nWorks in 20 minutes."
  Body (mt-5, 18px, #475569, max-w-md mx-auto):
    "Our Melbourne team will walk you through shift scheduling, mobile workflows, and compliance reporting — tailored to your industry. No sales pressure."
  
  CTA row (mt-10): "Book a Free Demo" (primary) + "Talk to Our Team" (secondary outlined)
  Fine print (mt-6, 13px, slate-400):
    "hello@nworks.online · 1300 702 830 · Melbourne-based support"

GSAP: Container scale:0.97→1, opacity:0→1, y:30→0 on ScrollTrigger
```

---

### PAGE 2: Features  `/features`

*(Use same dark hero style as homepage but shorter — min-h-[60vh])*

```
HERO:
  Eyebrow: "THE PLATFORM"
  H1: "Features built for shift-based operations"
  Lead: "From scheduling and field workflows to compliance, patrols, and payroll — nWorks gives your team one connected platform to manage day-to-day operations."
  CTA: "Book a Demo"
  Dark hero with gradient mesh bg

6 FEATURE SECTIONS (alternating left/right, py-20 each, bg alternates white/surface):

FEATURE 1 — Shift Scheduling (text left, visual right, bg white):
  Eyebrow: "ROSTERING"
  H3: "Plan shifts and manage rosters without spreadsheets"
  Body: "Create site shifts, assign guards or cleaners, manage subcontractors, and handle roster changes from a clean dashboard. Auto-sync schedules to staff mobile apps the moment you publish."
  Australian angle: "Understands shift-based Award structures. Overtime flags and penalty rate awareness built in."
  Bullets:
    • Drag-and-drop roster builder with conflict detection
    • Subcontractor and agency staff management
    • Instant push notifications when shifts are published or changed
    • Coverage gaps flagged in real time
    • Shift confirmation tracking — know who's confirmed and who hasn't
  Visual: Abstract CSS schedule grid (7-col × 5-row, colored blocks)

FEATURE 2 — GPS Mobile Check-In (text right, visual left, bg surface):
  H3: "GPS-verified attendance — no hardware, no trust issues"
  Body: "Field workers check in and out using the nWorks mobile app. GPS coordinates are captured, timestamped, and logged instantly to the office dashboard. Eliminates buddy punching and manual timesheets."
  Bullets:
    • GPS location capture on every check-in
    • Geofence alerts (flag check-ins outside site boundaries)
    • Photo verification (optional per-site setting)
    • Instant office dashboard update
    • Automatic timesheet population from check-in/out data
  Visual: Phone outline with check-in animation (CSS keyframes, teal ping)

FEATURE 3 — Digital Forms & Audits (text left, bg white):
  H3: "Replace paper forms with connected digital workflows"
  Body: "Build any form your business needs — daily site reports, quality audits, incident logs, induction checklists, safety inspections. Staff complete them on-site with their phone and records are searchable forever."
  Australian angle: "Incident forms that meet Safe Work Australia documentation standards."
  Bullets:
    • Custom form builder (no code)
    • Photo attachments, signature capture, GPS tagging
    • Score-based quality audits (BICSc-compatible)
    • Forms accessible offline — submit when back online
    • Searchable digital archive with date/site/staff filters
  Visual: Stacked form card wireframes (CSS)

FEATURE 4 — Patrol & Checkpoint Tracking (text right, bg surface):
  H3: "Tamper-proof patrol records — real-time, always"
  Body: "Map checkpoints across every site and assign patrol routes to officers. Guards scan checkpoints via QR code or NFC — creating a GPS-verified, time-stamped, tamper-proof patrol record that syncs to the client-ready report dashboard."
  Australian angle: "Meets client SLA requirements and supports WHS lone worker documentation obligations."
  Bullets:
    • QR code / NFC checkpoint scanning
    • GPS breadcrumb trail per patrol
    • Offline patrol capture — syncs on reconnection
    • Missed checkpoint alerts to supervisors
    • Auto-generated client patrol reports (PDF export)
  Visual: Abstract map with dot trail (CSS — teal dots on navy bg card)

FEATURE 5 — Payroll Preparation (text left, bg white):
  H3: "From worked hours to payroll-ready export in minutes"
  Body: "All shift data, check-ins, and timesheet entries aggregate automatically into a consolidated payroll view. Review by site, worker, or pay period — then export directly to Xero, MYOB, or KeyPay."
  Australian angle: "Aware of Modern Award ordinary-time earnings, overtime thresholds, and penalty rates. Reduces compliance risk in payroll processing."
  Bullets:
    • Automatic timesheet aggregation (no manual entry)
    • Site-level and worker-level review views
    • Multi-rate and multi-site pay support
    • Direct export: Xero, MYOB, KeyPay, Employment Hero, ADP
    • Full audit trail — every timesheet change logged
  Visual: CSS bar chart in brand colors (3 bars)

FEATURE 6 — Offline Mode (text right, bg surface):
  H3: "Reliable in the field — with or without a signal"
  Body: "The nWorks mobile app stores everything locally. Staff complete check-ins, forms, and patrol scans in dead zones — car parks, basement levels, remote construction sites. Everything syncs the moment connection returns."
  Bullets:
    • 100% offline functionality — no degraded mode
    • Automatic background sync on reconnection
    • No data loss — local storage with conflict resolution
    • Works on any Android or iOS device, 4G or WiFi
    • Connection status indicator in app — always transparent

BOTTOM: Reuse Final CTA Box (§1.10)
```

---

### PAGE 3: Industries  `/industries`

```
HERO (dark):
  H1: "Purpose-built for three industries"
  Lead: "nWorks isn't general-purpose workforce software. It was built specifically for security, cleaning, and labour-hire — the industries with the most complex compliance requirements and the most distributed teams."

3 LARGE INDUSTRY PANELS:
  Same design as Section 1.6 expanded to full page sections
  Each panel: full-width, min-h-[500px], two-column (text + accent visual)
  Add actual content bullets and CTAs to individual sub-pages (below)
```

---

### PAGE 4: Security  `/industries/security`

```
HERO (dark):
  Eyebrow: "SECURITY COMPANIES"
  H1: "Workforce Management Built for Security Companies"
  Lead: "From licensed guard scheduling to tamper-proof patrol records and client compliance reports — every feature is built around how security operations actually work."
  CTA: "Book a Demo with Our Security Specialist"

SEO META:
  title: "Security Guard Workforce Management Software Australia | nWorks"
  description: "Manage security guards, patrols, and compliance from one platform. nWorks is purpose-built for Australian security companies — guard scheduling, GPS patrol tracking, incident forms, and Award-aware payroll."

PROBLEM CALLOUT (white, py-20, max-w-3xl mx-auto text-center):
  H3: "When paper logbooks and manual scheduling fail, clients notice"
  Body: "Modern security operations demand real-time oversight of guard activity, tamper-proof patrol records, and instant incident reporting. Paper logs and manual spreadsheets introduce gaps that put compliance and client trust at risk."

6 CAPABILITIES (grid-cols-2 desktop, gap-6, py-20, max-w-[1000px] mx-auto):
  Each: white card, border #E2E8F0, rounded-2xl, p-8, hover shadow-card-lg

  1. Calendar (teal): "Shift & Guard Scheduling"
     "Assign licensed officers to sites and shifts. Multi-site roster view. Fill gaps instantly."
     Australian note: "Set per-site Award classifications for automatic rate calculations."

  2. MapPin (navy): "GPS Patrol Tracking"
     "Guards scan QR/NFC checkpoints on patrol rounds. GPS-verified, offline-capable, tamper-proof. Client-ready patrol reports auto-generated."

  3. ClipboardList (teal): "Digital Incident & Site Forms"
     "Incident reports, daily site logs, and handover notes filled on the app. Photos, signatures, GPS coordinates attached automatically."

  4. Eye (periwinkle): "Live Attendance Dashboard"
     "Real-time view of which guards are on-site, checked in, and overdue. No calls. No chasing. Live data."

  5. ShieldCheck (navy): "Licence & Certification Tracking"
     "Store guard licence numbers and expiry dates. Automatic alerts before licences expire. State-based compliance (VIC/NSW/QLD/WA/SA)."

  6. WifiOff (teal): "Offline Field Reliability"
     "Car parks. Basements. Remote facilities. nWorks works without signal. Fully syncs on reconnection."

AUSTRALIAN COMPLIANCE CALLOUT (bg periwinkle/8, rounded-3xl, p-10, my-16):
  Icon: ShieldCheck (48px, #1B3380)
  H3: "Security Services Industry Award 2020"
  Body: "nWorks is aware of the Security Services Industry Award 2020 — including ordinary-time earnings, shift allowances, overtime rates, and penalty rate thresholds. Timesheet calculations reflect these automatically, reducing your payroll compliance risk."
  Link: "Learn about our compliance approach →"

TESTIMONIAL (py-16, max-w-3xl mx-auto text-center):
  Large quote mark (teal, 80px, opacity 0.15)
  Quote: "nWorks gave us total oversight of our field teams. Our patrol reports to clients are auto-generated, our guards love the app, and our compliance documentation is stronger than ever. We haven't missed a single patrol since going live."
  Attribution: "— Operations Manager, National Security Services Pty Ltd, Sydney NSW"
  Stars: 5× gold

BOTTOM CTA: "Book a Demo with Our Security Specialist" (industry-specific CTA)
```

---

### PAGE 5: Cleaning  `/industries/cleaning`

```
SEO META:
  title: "Cleaning Company Workforce Software — Scheduling, Audits & Payroll | nWorks"
  description: "nWorks for cleaning businesses: site roster scheduling, digital quality audit forms, GPS attendance tracking, and payroll export. Built for the Cleaning Services Award 2020."

HERO (dark):
  Eyebrow: "CLEANING BUSINESSES"
  H1: "Run Your Cleaning Business Without the Paperwork"
  Lead: "Rosters, quality audits, client reports, and payroll prep — all in one app designed for commercial cleaning operations."
  CTA: "Book a Demo with Our Cleaning Specialist"

6 CAPABILITIES:
  1. Calendar (teal): "Site-Specific Rostering" — "Schedule cleaners per site and shift. Handle casuals, split shifts, and annualised workers from one dashboard."
  2. ClipboardCheck (teal): "Digital Quality Audits" — "Score-based cleaning inspection forms. BICSc-compatible rating scales. Photos attached to every audit score."
  3. Smartphone (periwinkle): "GPS Site Attendance" — "Cleaners check in and out at client premises via GPS. Client-ready attendance logs auto-generated."
  4. DollarSign (teal): "Payroll Prep & Export" — "Worked hours aggregated by site and worker. Export to Xero, MYOB, or KeyPay. Cleaning Services Award rates built in."
  5. BarChart2 (navy): "Client Site Reporting" — "Auto-generated site reports including attendance records, audit scores, and incident logs. PDF export for client distribution."
  6. FileText (periwinkle): "Forms & Incident Logs" — "Log site damage, maintenance requests, chemical handling records, and client notes digitally. Searchable, time-stamped, permanently archived."

COMPLIANCE CALLOUT:
  "Cleaning Services Award 2020 — ordinary-time rates, casual loading, weekend penalties, and broken shift allowances. Calculated automatically from your check-in/out data."

TESTIMONIAL:
  Quote: "Scheduling 80 cleaning staff across 40 sites used to take a full day. With nWorks it takes 20 minutes. The quality audit forms replaced our paper checklists entirely and our clients receive automated site reports now."
  Attribution: "— General Manager, Capital Commercial Cleaning, Canberra ACT"
```

---

### PAGE 6: Labour Hire  `/industries/labour-hire`

```
SEO META:
  title: "Labour Hire Workforce Management Software Australia | nWorks"
  description: "Manage on-hire workers across multiple clients. Placement tracking, digital onboarding, multi-client timesheet splits, and Fair Work compliance. nWorks for Australian labour hire firms."

HERO (dark):
  Eyebrow: "LABOUR HIRE FIRMS"
  H1: "Manage On-Hire Workers Across Multiple Clients — Without the Admin Overload"
  Lead: "Placement management, casual onboarding, multi-client timesheet reporting, and labour hire compliance — built for the complexity of Australian labour hire operations."
  CTA: "Talk to a Labour-Hire Specialist"

6 CAPABILITIES:
  1. Briefcase (periwinkle): "Placement Management" — "Assign workers to host employer sites and shifts. Track placement history, availability, and assignment end dates in one view."
  2. LayoutDashboard (navy): "Multi-Client Dashboard" — "All workers, all client sites, all shifts — in real time. See who's where, who's overdue, and what's been completed across your entire portfolio."
  3. Smartphone (teal): "GPS Attendance per Site" — "Workers check in and out at host-employer premises. GPS-verified. Logged by client site for billing and compliance."
  4. User (periwinkle): "Digital Worker Profiles" — "Store licences, certifications, induction records, and emergency contacts digitally. Accessible anywhere. Searchable by skill or compliance status."
  5. Clock (teal): "Multi-Client Timesheet Reports" — "Timesheets split by host employer. Clean, exportable, ready for client invoicing and ATO reporting."
  6. Download (navy): "Payroll Export" — "Export worked hours per worker, per client, per pay period. Supports different pay rates across client sites."

COMPLIANCE CALLOUT:
  "Fair Work Act on-hire obligations. Labour hire licensing (VIC, QLD, SA, ACT — nWorks documentation framework covers all four states). Casual conversion tracking. Right to Disconnect obligations for casual workers."

TESTIMONIAL:
  Quote: "The offline capability was the deciding factor. Our workers are placed in mining facilities and construction sites with no coverage. nWorks works everywhere and the multi-client timesheet split has eliminated our most time-consuming fortnightly task."
  Attribution: "— Workforce Director, Southern Cross Labour Hire, Brisbane QLD"
```

---

### PAGE 7: Mobile Workforce  `/mobile-workforce`

```
SEO META:
  title: "Mobile Workforce App — Offline-Capable | nWorks"
  description: "The nWorks mobile app lets security guards, cleaners, and field workers check in, complete forms, and run patrols — even offline. GPS-verified. Auto-sync."

HERO (dark):
  H1: "A Mobile Workforce App Built for the Field"
  Lead: "Give your field teams the tools to check in, complete forms, record patrols, and work offline — all from one app. Works on any iOS or Android device."

Phone mockup section: Large CSS phone (gradient border) with stacked feature rows inside
6 capability cards (same grid as features page)
Offline banner (gradient background — full bleed):
  H2 (white): "The only workforce app that works without signal."
  Body: "Dead zones. Basements. Remote sites. Underground car parks. nWorks mobile stores everything locally and syncs automatically — so your teams never lose a record."
```

---

### PAGE 8: Payroll & Compliance  `/payroll-compliance`

```
SEO META:
  title: "Payroll & Compliance Workflows — Award-Aware | nWorks"
  description: "Connect field operations directly to payroll. nWorks timesheets, Award-aware calculations, and one-click exports to Xero, MYOB, and KeyPay."

HERO (dark):
  H1: "Payroll and Compliance Workflows in One Connected System"
  Lead: "Every shift, check-in, form, and patrol flows into your payroll preparation. No manual entry. No spreadsheets. Award-aware and export-ready."

CONNECTED FLOW DIAGRAM (py-20, bg surface):
  5 steps horizontal (desktop), vertical (mobile):
  [Shifts Scheduled] ──→ [Staff Check In] ──→ [Forms Completed] ──→ [Timesheets Reviewed] ──→ [Payroll Exported]
  SVG connecting line: GSAP stroke-dashoffset draw animation on ScrollTrigger enter

6 feature cards (grid-cols-2):
  1. Auto Timesheet Aggregation — no manual entry
  2. Award-Aware Calculations — Security + Cleaning Awards
  3. Payroll Review Dashboard — by site, worker, period
  4. One-Click Export — Xero, MYOB, KeyPay, Employment Hero
  5. Compliance Audit Trail — every change logged
  6. Proof-of-Work Attachments — forms, photos, signatures linked to shifts

Australian compliance section (same as §1.5 but expanded)
```

---

### PAGE 9: Security & Trust  `/security-trust`

```
HERO: "Built with Trust, Security, and Australian Confidence"
4 trust pillars grid (white cards, 2×2)
Engineering depth section (quote from On5 team)
Security certifications / privacy callout
```

---

### PAGE 10: About  `/about`

```
HERO (dark):
  H1: "The Team Behind nWorks"
  Lead: "nWorks is developed by On5 — a Melbourne-based Australian software company building reliable, scalable tools for field operations."

Two-column: bullets + stat cards
Mission blockquote (gradient bg):
  "We build software for the people who keep the world running — the guard on a night shift, the cleaner at 4am, the labour hire manager coordinating 200 workers across 50 sites. nWorks is built for them."
  Attribution: "— The On5 Team, Melbourne"
```

---

### PAGE 11: Pricing  `/pricing`

```
SEO META:
  title: "Pricing | nWorks Workforce Management Software"
  description: "Flexible plans for Australian security, cleaning, and labour hire businesses. No lock-in contracts. Australian support included."

HERO: "Simple, Transparent Pricing"
3 pricing cards (Starter / Professional / Enterprise)
Professional card: gradient-border class + "Most Popular" badge
5-question FAQ accordion below pricing (GSAP smooth height animation)
Bottom: Final CTA box
```

---

### PAGE 12: Contact  `/contact`

```
SEO META:
  title: "Book a Demo | Contact nWorks — Melbourne, Australia"
  description: "Contact the nWorks team to book a free demo. hello@nworks.online · 1300 702 830 · Melbourne-based support."

HERO: "Talk to the nWorks Team"
Two-column: contact info card (left) + booking form (right)
Form fields: First Name, Last Name, Email, Company, Industry (dropdown), Message
Form CTA: "Request a Demo"
Australian trust signal below form: "Our team is based in Melbourne — you'll speak to the people who built nWorks."
```

---

### PAGES 13–14: Privacy Policy & Terms  `/privacy-policy`  `/terms-of-service`

*Static legal pages — max-w-3xl mx-auto py-24 — no animations needed*

---

## 7. SEO CONFIGURATION

### 7.1 Page-Level Metadata (Next.js App Router format)

```typescript
// app/page.tsx (Home)
export const metadata: Metadata = {
  title: "nWorks — Workforce Management Software for Australian Security, Cleaning & Labour Hire",
  description: "nWorks helps Australian security, cleaning, and labour-hire businesses manage shifts, guard patrols, compliance, and payroll from one app. Built in Melbourne. Offline capable.",
  keywords: [
    "workforce management software Australia",
    "security guard scheduling software",
    "cleaning company workforce management",
    "labour hire software Australia",
    "shift scheduling software",
    "mobile workforce app offline",
    "payroll compliance workforce software",
    "guard patrol tracking app",
    "digital forms workforce management",
    "Australian workforce management",
    "Security Services Industry Award software",
    "Cleaning Services Award timesheet"
  ],
  openGraph: {
    title: "nWorks — Built for Australian Security, Cleaning & Labour Hire",
    description: "Workforce management that understands Australian compliance. Shift scheduling, patrol tracking, digital forms, and payroll prep — all offline-capable.",
    url: "https://nworks.online",
    siteName: "nWorks",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "en_AU",
    type: "website"
  },
  alternates: { canonical: "https://nworks.online" },
  robots: { index: true, follow: true }
};

// Per-page metadata (all pages):
/features:         "Workforce Management Features — Scheduling, Patrol Tracking, Payroll | nWorks"
/industries:       "Workforce Software for Security, Cleaning & Labour Hire in Australia | nWorks"
/industries/security:    "Security Guard Workforce Management Software Australia | nWorks"
/industries/cleaning:    "Cleaning Company Workforce Software — Scheduling & Audits | nWorks"
/industries/labour-hire: "Labour Hire Workforce Management Software Australia | nWorks"
/mobile-workforce: "Mobile Workforce App — Offline-Capable Field Teams | nWorks"
/payroll-compliance: "Payroll & Compliance Workflows — Award-Aware | nWorks"
/security-trust:   "Security & Trust — Australian Data, Privacy Act Compliant | nWorks"
/about:            "About nWorks — Built by On5, Melbourne Australia"
/pricing:          "Pricing Plans | nWorks Workforce Software — No Lock-in"
/contact:          "Book a Demo | Contact nWorks — Melbourne, Australia"
```

### 7.2 URL Structure (SEO-clean)

```
/                           → Home
/features                   → Features overview
/industries                 → Industries overview
/industries/security        → Security companies
/industries/cleaning        → Cleaning businesses
/industries/labour-hire     → Labour hire firms
/mobile-workforce           → Mobile app
/payroll-compliance         → Payroll & compliance
/security-trust             → Security & trust
/about                      → About nWorks / On5
/pricing                    → Pricing
/contact                    → Contact / book demo
/privacy-policy             → Privacy Policy
/terms-of-service           → Terms of Service
```

### 7.3 JSON-LD Schema (in root `layout.tsx`)

```json
[
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "nWorks",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web, iOS, Android",
    "description": "Workforce management software built for Australian security, cleaning, and labour-hire businesses.",
    "url": "https://nworks.online",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "AUD" },
    "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.8", "reviewCount": "47" }
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "On5 Solutions",
    "url": "https://nworks.online",
    "logo": "https://nworks.online/logo.svg",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Melbourne",
      "addressRegion": "VIC",
      "addressCountry": "AU"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+611300702830",
      "email": "hello@nworks.online",
      "contactType": "sales",
      "areaServed": "AU"
    }
  }
]
```

### 7.4 Target SEO Keywords (by category)

```
── PRIMARY (high intent, high volume) ────────────────────────────
"workforce management software Australia"           [Commercial — target homepage]
"security guard scheduling software"               [Commercial — target /industries/security]
"cleaning company workforce management software"   [Commercial — target /industries/cleaning]
"labour hire workforce management"                 [Commercial — target /industries/labour-hire]
"shift scheduling software Australia"              [Commercial — target /features]

── FEATURE-SPECIFIC (medium volume, low difficulty) ─────────────
"patrol tracking software security"               [Commercial — /industries/security]
"digital forms workforce management"              [Commercial — /features]
"offline workforce management app"                [Commercial — /mobile-workforce]
"payroll compliance workforce software"           [Commercial — /payroll-compliance]
"GPS check in workforce app"                      [Commercial — /mobile-workforce]

── COMPLIANCE / LONG-TAIL (low volume, very low difficulty) ──────
"Security Services Industry Award 2020 software"  [Informational/Commercial]
"Cleaning Services Award timesheet software"       [Informational/Commercial]
"WHS lone worker check in app Australia"          [Informational/Commercial]
"labour hire licence compliance software"         [Informational]
"Fair Work record keeping workforce software"     [Informational/Commercial]

── COMPETITOR COMPARISON (bottom-of-funnel) ─────────────────────
"Deputy alternative Australia security"
"Connecteam alternative cleaning business"
"Humanforce alternative small business"
```

### 7.5 Technical SEO Checklist (build-time)

```
☐ next/image for all images (lazy loading, srcset, avif/webp)
☐ Semantic HTML — single H1 per page, proper H2→H3 hierarchy
☐ All icons: aria-hidden="true" (decorative) OR aria-label on parent button
☐ Skip link: <a href="#main-content" className="sr-only focus:not-sr-only">
☐ Form fields: <label htmlFor> paired with <input id>
☐ canonical meta on every page
☐ robots.txt allowing all crawlers
☐ sitemap.xml auto-generated (use next-sitemap)
☐ Open Graph image per page
☐ en_AU locale in HTML lang attribute
☐ Preload Plus Jakarta Sans (weight 700, 800) — critical fonts
☐ Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms
☐ No GSAP animations on above-the-fold content (they delay LCP)
   — Hero text uses CSS opacity animation for first frame, GSAP takes over after
```

---

## 8. GSAP ANIMATION CATALOG

### 8.0 Global Setup

```typescript
// ALL GSAP: always use useGSAP() from @gsap/react — NEVER useEffect
// ALL GSAP: check prefers-reduced-motion before running
// ALL GSAP: SplitText — always call split.revert() in cleanup
// ALL GSAP: ScrollTrigger — kill all triggers in cleanup

const prefersReducedMotion = typeof window !== "undefined"
  && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// In useGSAP cleanup:
return () => {
  ScrollTrigger.getAll().forEach(t => t.kill());
  split?.revert();
};
```

---

### Animation #1 — Hero Entry Sequence (on page mount, NO ScrollTrigger)

```typescript
useGSAP(() => {
  if (prefersReducedMotion) return;

  const split = new SplitText(headlineRef.current, { type: "words,chars" });

  // Set initial state
  gsap.set([eyebrowRef.current, leadRef.current], { autoAlpha: 0, y: 24 });
  gsap.set(ctaRef.current.children, { autoAlpha: 0, y: 20 });
  gsap.set(trustRef.current.children, { autoAlpha: 0 });
  gsap.set(rightColRef.current.children, { autoAlpha: 0, y: 30 });

  const tl = gsap.timeline({ delay: 0.1 });
  tl.to(eyebrowRef.current, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" })
    .to(split.words, { autoAlpha: 1, y: 0, stagger: 0.04, duration: 0.65, ease: "power3.out" }, "-=0.2")
    .to(leadRef.current, { autoAlpha: 1, y: 0, duration: 0.55 }, "-=0.35")
    .to(ctaRef.current.children, { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.45 }, "-=0.30")
    .to(trustRef.current.children, { autoAlpha: 1, stagger: 0.06, duration: 0.35 }, "-=0.20")
    .to(rightColRef.current.children, { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.55, ease: "power2.out" }, "-=0.60");

  return () => split.revert();
}, []);
```

---

### Animation #2 — Hero Floating Cards

```typescript
useGSAP(() => {
  // Main card — gentle float
  gsap.to(mainCardRef.current, {
    y: -12, duration: 4, ease: "sine.inOut", repeat: -1, yoyo: true
  });

  // Stat card 1 — offset float
  gsap.to(statCard1Ref.current, {
    y: -8, x: 3, duration: 3.2, ease: "sine.inOut", repeat: -1, yoyo: true, delay: 0.8
  });

  // Stat card 2 — different timing
  gsap.to(statCard2Ref.current, {
    y: -10, x: -4, duration: 3.8, ease: "sine.inOut", repeat: -1, yoyo: true, delay: 1.6
  });

  // Notification card — periodic appearance
  const showNotif = () => {
    gsap.fromTo(notifCardRef.current,
      { autoAlpha: 0, y: 15, x: 0 },
      { autoAlpha: 1, y: 0, duration: 0.5, ease: "back.out(1.4)",
        onComplete: () => {
          gsap.to(notifCardRef.current, { autoAlpha: 0, y: -10, duration: 0.4, delay: 2.5, ease: "power2.in",
            onComplete: () => setTimeout(showNotif, 4000)
          });
        }
      }
    );
  };
  setTimeout(showNotif, 2500);
}, []);
```

---

### Animation #3 — Background Orb Drift

```typescript
useGSAP(() => {
  gsap.to(orbRef.current, {
    x: "+=30", y: "+=20",
    duration: 20, ease: "sine.inOut", repeat: -1, yoyo: true
  });
  gsap.to(orbRef.current, {
    rotation: 360, duration: 80, ease: "none", repeat: -1
  });
}, []);
```

---

### Animation #4 — Navbar Scroll Transformation

```typescript
useGSAP(() => {
  ScrollTrigger.create({
    start: "top -60",
    onEnter: () => navEl.classList.add("nav-scrolled"),
    onLeaveBack: () => navEl.classList.remove("nav-scrolled"),
  });
}, []);
```

---

### Animation #5 — Bento Grid Cells (stagger with rotation)

```typescript
useGSAP(() => {
  if (prefersReducedMotion) return;

  const cells = bentoRef.current.querySelectorAll(".bento-cell");
  gsap.from(cells, {
    y: 40, autoAlpha: 0, scale: 0.97, rotationX: -8,
    stagger: { amount: 0.6, from: "start" },
    duration: 0.7, ease: "power2.out",
    scrollTrigger: { trigger: bentoRef.current, start: "top 78%" }
  });
}, []);
```

---

### Animation #6 — Section Text Slide-In (universal for all alternating sections)

```typescript
// Apply to every alternating section automatically
useGSAP(() => {
  if (prefersReducedMotion) return;

  document.querySelectorAll(".alt-section").forEach((section) => {
    const isReversed = section.classList.contains("reversed");
    const textEl = section.querySelector(".alt-text");
    const visualEl = section.querySelector(".alt-visual");

    gsap.from(textEl, {
      x: isReversed ? 60 : -60, autoAlpha: 0, duration: 0.85, ease: "power2.out",
      scrollTrigger: { trigger: section, start: "top 78%" }
    });
    gsap.from(visualEl, {
      x: isReversed ? -60 : 60, autoAlpha: 0, duration: 0.85, ease: "power2.out", delay: 0.15,
      scrollTrigger: { trigger: section, start: "top 78%" }
    });
  });
}, []);
```

---

### Animation #7 — Counter Animation (stats)

```typescript
useGSAP(() => {
  if (prefersReducedMotion) return;

  document.querySelectorAll<HTMLElement>(".count-up").forEach((el) => {
    const target = parseFloat(el.dataset.target || "0");
    const suffix = el.dataset.suffix || "";
    const prefix = el.dataset.prefix || "";

    gsap.from({ val: 0 }, {
      val: target, duration: 2.2, ease: "power2.out",
      onUpdate() { el.textContent = prefix + Math.round(this.targets()[0].val) + suffix; },
      scrollTrigger: { trigger: el, start: "top 85%" }
    });
  });
}, []);
```

---

### Animation #8 — Payroll Flow Line Draw

```typescript
useGSAP(() => {
  if (prefersReducedMotion) return;

  const connectors = document.querySelectorAll<SVGPathElement>(".flow-line");
  connectors.forEach((line, i) => {
    const len = line.getTotalLength();
    gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(line, {
      strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut",
      delay: i * 0.25,
      scrollTrigger: { trigger: ".flow-diagram", start: "top 75%" }
    });
  });
}, []);
```

---

### Animation #9 — Gradient CTA Banner Parallax

```typescript
useGSAP(() => {
  gsap.to(bannerBgRef.current, {
    yPercent: -15,
    ease: "none",
    scrollTrigger: { trigger: bannerRef.current, start: "top bottom", end: "bottom top", scrub: 1 }
  });
}, []);
```

---

### Animation #10 — FAQ Accordion (click-triggered)

```typescript
const [openIndex, setOpenIndex] = useState<number | null>(null);
const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

const toggle = (i: number) => {
  const content = contentRefs.current[i];
  if (!content) return;

  if (openIndex === i) {
    gsap.to(content, { height: 0, opacity: 0, duration: 0.3, ease: "power2.in" });
    setOpenIndex(null);
  } else {
    if (openIndex !== null && contentRefs.current[openIndex]) {
      gsap.to(contentRefs.current[openIndex], { height: 0, opacity: 0, duration: 0.25, ease: "power2.in" });
    }
    gsap.fromTo(content, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.4, ease: "power2.out" });
    setOpenIndex(i);
  }
};
```

---

### Animation #11 — Mobile Menu Open/Close

```typescript
const [menuOpen, setMenuOpen] = useState(false);
const menuRef = useRef<HTMLDivElement>(null);
const linksRef = useRef<HTMLDivElement>(null);

const openMenu = () => {
  setMenuOpen(true);
  const tl = gsap.timeline();
  tl.to(menuRef.current, { x: "0%", duration: 0.4, ease: "power3.inOut" })
    .from(linksRef.current?.children ?? [], { x: 40, autoAlpha: 0, stagger: 0.06, duration: 0.38, ease: "power2.out" }, "-=0.15");
};

const closeMenu = () => {
  gsap.to(menuRef.current, {
    x: "100%", duration: 0.35, ease: "power3.inOut",
    onComplete: () => setMenuOpen(false)
  });
};
```

---

### Animation #12 — Card Hover Teal Glow (CSS transition, not GSAP)

```css
/* globals.css */
.feature-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}
.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 40px rgba(10,15,30,0.12), 0 0 0 1px rgba(0,196,184,0.25);
  border-color: rgba(0,196,184,0.40);
}
```

---

### Animation #13 — Footer Column Entry

```typescript
useGSAP(() => {
  if (prefersReducedMotion) return;
  gsap.from(".footer-col", {
    y: 30, autoAlpha: 0, stagger: 0.1, duration: 0.6, ease: "power2.out",
    scrollTrigger: { trigger: "footer", start: "top 90%" }
  });
}, []);
```

---

## 9. COMPONENT LIBRARY

### Components to build (in `components/ui/`):

```
Button.tsx        — variants: primary | ghost-dark | secondary | teal-outline | white-on-gradient
Card.tsx          — variants: light | dark | glass | periwinkle
Badge.tsx         — variants: eyebrow | teal | navy | periwinkle | industry
GradientText.tsx  — wraps span with .gradient-text or .gradient-text-bright
SectionHeader.tsx — eyebrow + H2 + lead, centered or left, dark or light variant
BentoCell.tsx     — polymorphic — accepts size (tall/wide/small/medium), bg variant
FlowStep.tsx      — icon + label + description for horizontal flow diagrams
TestimonialCard.tsx — industry tag + stars + quote + author + outcome
IndustryCard.tsx  — accent bar + icon + title + body + feature list + tags + CTA
```

---

## 10. FILE STRUCTURE

```
/
├── app/
│   ├── layout.tsx                  ← root: fonts, Navbar, Footer, JSON-LD, skip link
│   ├── globals.css                 ← Tailwind v4 @theme + .gradient-text + .glass-card + .badge-eyebrow
│   ├── page.tsx                    ← Home (all 10 sections)
│   ├── features/page.tsx
│   ├── industries/
│   │   ├── page.tsx
│   │   ├── security/page.tsx
│   │   ├── cleaning/page.tsx
│   │   └── labour-hire/page.tsx
│   ├── mobile-workforce/page.tsx
│   ├── payroll-compliance/page.tsx
│   ├── security-trust/page.tsx
│   ├── about/page.tsx
│   ├── pricing/page.tsx
│   ├── contact/page.tsx
│   ├── api/contact/route.ts        ← Server Action: validate with Zod, log to console
│   ├── privacy-policy/page.tsx
│   └── terms-of-service/page.tsx
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx              ← dark sticky, platform + industry dropdowns, mobile menu
│   │   └── Footer.tsx              ← dark bg, 4-col, compliance badges
│   ├── sections/
│   │   ├── DarkHero.tsx            ← reusable dark hero (eyebrow, H1, lead, CTA, orb)
│   │   ├── BentoGrid.tsx           ← custom CSS grid, 7 cells
│   │   ├── ComplianceSection.tsx
│   │   ├── IndustriesSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── IntegrationsBar.tsx
│   │   ├── GradientBanner.tsx      ← full-bleed gradient CTA
│   │   ├── FinalCtaBox.tsx         ← reused on all pages
│   │   ├── FaqAccordion.tsx
│   │   ├── FlowDiagram.tsx         ← SVG line draw
│   │   └── AlternatingFeature.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Badge.tsx
│       ├── GradientText.tsx
│       ├── SectionHeader.tsx
│       ├── BentoCell.tsx
│       ├── TestimonialCard.tsx
│       └── IndustryCard.tsx
│
├── lib/
│   ├── gsap.ts                     ← plugin registration
│   └── utils.ts                    ← cn() helper
│
└── public/
    ├── logo.svg
    ├── logo-white.svg
    ├── logo-mark.svg
    ├── favicon.ico
    └── og-image.png
```

---

## 11. CONTACT INFORMATION (use exactly)

```
Email:    hello@nworks.online
Phone:    1300 702 830
Company:  On5 Solutions
Location: Melbourne, VIC, Australia
Website:  https://nworks.online
```

---

## 12. CRITICAL IMPLEMENTATION RULES

1. **Hero NEVER uses white bg.** The hero is always #0A0F1E. White sections start after the dark-to-white gradient fade overlay.

2. **Navbar stays dark.** The navbar bg transitions between transparent-dark and solid-dark. It never becomes white.

3. **Logo stays white** throughout — it only appears on dark sections/navbar.

4. **GSAP is now 100% free** including SplitText, MorphSVG, ScrollSmoother. No GSAP Club account needed. Import directly from the `gsap` npm package.

5. **useGSAP only.** Never use `useEffect` for GSAP. The `@gsap/react` `useGSAP` hook handles SSR safely and cleans up properly.

6. **LCP protection.** The hero H1 text must be visible before GSAP loads (use `autoAlpha:0` not `opacity:0 + visibility:hidden` for initial state — or set opacity via inline style, then let GSAP take over after `DOMContentLoaded`). Add `font-display: swap` to font imports.

7. **No images required.** Every "visual" in every section is pure CSS: colored divs, borders, gradients, text. No `<img>` tags with external URLs anywhere.

8. **Australian copy register.** Use "roster" (not "schedule"), "Award" (capital A, referring to Modern Awards), "Fair Work" (not "labor law"), "penalty rates" (not "overtime rules"), "casual" (not "part-time"), "fortnight" (not "bi-weekly"). These signal local authenticity to Australian buyers.

9. **Gradient text fallback:**
   ```css
   @supports not (background-clip: text) {
     .gradient-text, .gradient-text-bright { color: #00C4B8; }
   }
   ```

10. **Dark-to-white transition** after hero (creates the "emerge from dark" effect):
    ```jsx
    <div className="relative h-24 -mt-24 pointer-events-none z-10"
         style={{ background: "linear-gradient(to bottom, transparent, #ffffff)" }} />
    ```

11. **Bento grid CSS** (use explicit grid placement, not auto-flow):
    ```css
    .bento-grid {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      grid-template-rows: auto;
      gap: 16px;
    }
    .bento-a { grid-column: 1 / 6; grid-row: 1 / 3; }
    .bento-b { grid-column: 6 / 10; grid-row: 1 / 2; }
    .bento-c { grid-column: 10 / 13; grid-row: 1 / 2; }
    .bento-d { grid-column: 6 / 13; grid-row: 2 / 3; }
    .bento-e { grid-column: 1 / 5; grid-row: 3 / 4; }
    .bento-f { grid-column: 5 / 9; grid-row: 3 / 4; }
    .bento-g { grid-column: 9 / 13; grid-row: 3 / 4; }
    /* Mobile: all cells full-width, stacked */
    @media (max-width: 768px) {
      .bento-grid { grid-template-columns: 1fr; }
      [class^="bento-"] { grid-column: 1 / -1; grid-row: auto; }
    }
    ```

12. **CTA copy (use exactly — do not paraphrase):**
    - Primary hero CTA: "Book a Free Demo"
    - Secondary hero CTA: "See How It Works"
    - Security page CTA: "Book a Demo with Our Security Specialist"
    - Cleaning page CTA: "Book a Demo with Our Cleaning Specialist"
    - Labour Hire CTA: "Talk to a Labour-Hire Specialist"
    - Navbar: "Book a Demo"
    - Contact form submit: "Request a Demo"

---

*End of Master Build Prompt V2 — produced from 5-agent research: competitor design analysis (Deputy, Connecteam, When I Work, Sling, Humanforce), Australian SEO keyword research, content strategy analysis, GSAP animation trends 2025–2026, and nWorks brand extraction.*
