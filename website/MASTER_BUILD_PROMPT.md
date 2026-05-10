# nWorks Website — Master Build Prompt
> Give this entire document to any AI (Cursor, Claude, GPT-4o, etc.) to build the site exactly as specified.
> All content is pre-written. All colors are exact. All animations are described. The AI just builds.

---

## 0. What You Are Building

A production-ready marketing website for **nWorks** — a B2B SaaS workforce management platform built by **On5** (Melbourne-based Australian software company). The site targets operations managers at security, cleaning, and labour-hire businesses in Australia.

**Design philosophy:** White-first, minimal, premium B2B SaaS. Think Linear / Vercel / Stripe-level polish on a white canvas. GSAP-powered scroll animations throughout. No stock photos — use abstract CSS gradients, clean wireframe-style device mockups, and Lucide icons only.

---

## 1. Tech Stack

### Exact Packages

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

**Framework:** Next.js 15 (App Router, TypeScript, strict mode)
**Styling:** Tailwind CSS v4
**Animations:** GSAP 3 + ScrollTrigger + SplitText (from GSAP Club or local)
**Icons:** Lucide React only
**Fonts:** `next/font/google` — Plus Jakarta Sans (headings) + Inter (body)

---

## 2. Design System

### 2.1 Color Palette

Colors extracted directly from the nWorks logo (a navy-to-teal dual-tone gradient "n." mark):

```css
/* ── BRAND COLORS ─────────────────────────────────────── */
--brand-navy:      #1B3380;   /* Deep navy — logo left stroke back layer */
--brand-blue:      #2E63D9;   /* Royal blue — logo left stroke front layer */
--brand-teal:      #00C4B8;   /* Vibrant teal — logo right arch + dot */

/* ── BRAND GRADIENT (use on CTAs, headings, accents) ──── */
--brand-gradient:  linear-gradient(135deg, #1B3380 0%, #2E63D9 45%, #00C4B8 100%);

/* ── BACKGROUNDS ─────────────────────────────────────── */
--bg-white:        #FFFFFF;   /* Primary page background */
--bg-surface:      #F8FAFC;   /* Alternate section background */
--bg-subtle:       #F1F5F9;   /* Card backgrounds */
--bg-muted:        #E2E8F0;   /* Borders, dividers */

/* ── TEXT ─────────────────────────────────────────────── */
--text-primary:    #0F172A;   /* Headings */
--text-body:       #334155;   /* Body copy */
--text-muted:      #64748B;   /* Captions, labels */
--text-inverse:    #FFFFFF;   /* Text on dark/gradient backgrounds */

/* ── SEMANTIC ─────────────────────────────────────────── */
--success:         #10B981;
--warning:         #F59E0B;
--error:           #EF4444;
```

**Tailwind v4 `@theme` block in `globals.css`:**
```css
@theme {
  --color-brand-navy:    #1B3380;
  --color-brand-blue:    #2E63D9;
  --color-brand-teal:    #00C4B8;
  --color-surface:       #F8FAFC;
  --color-subtle:        #F1F5F9;
  --color-muted-border:  #E2E8F0;
}
```

### 2.2 Typography

```
Heading font:  Plus Jakarta Sans  (weights: 600, 700, 800)
Body font:     Inter               (weights: 400, 500, 600)

── TYPE SCALE (desktop) ──────────────────────────────────────────
h1:      64px / line-height 1.1  / weight 800 / letter-spacing -0.02em
h2:      48px / line-height 1.15 / weight 700 / letter-spacing -0.015em
h3:      32px / line-height 1.25 / weight 700
h4:      24px / line-height 1.35 / weight 600
p-lead:  20px / line-height 1.6  / weight 400
p-body:  16px / line-height 1.7  / weight 400
small:   14px / line-height 1.5  / weight 500
eyebrow: 12px / line-height 1    / weight 600 / letter-spacing 0.1em / UPPERCASE

── TYPE SCALE (mobile — scale down ~20%) ─────────────────────────
h1: 40px, h2: 32px, h3: 24px, h4: 20px, p-lead: 18px
```

### 2.3 Spacing & Layout

```
Max content width:  1200px  (class: max-w-[1200px] mx-auto px-6)
Section padding:    py-24 desktop / py-16 mobile
Column gutter:      gap-8 (32px)
Border radius:      sm:8px  md:12px  lg:16px  xl:24px  pill:9999px
```

### 2.4 Shadows

```css
.shadow-card:  0 4px 16px rgba(27, 51, 128, 0.08);    /* brand-tinted */
.shadow-lg:    0 12px 40px rgba(27, 51, 128, 0.12);
.shadow-xl:    0 24px 64px rgba(27, 51, 128, 0.16);
.shadow-glow:  0 0 40px rgba(0, 196, 184, 0.25);       /* teal glow */
```

### 2.5 Gradient Text Utility

```css
/* globals.css */
.gradient-text {
  background: linear-gradient(135deg, #1B3380 0%, #2E63D9 45%, #00C4B8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

### 2.6 Reusable Button Styles

```
Primary (gradient):
  background: linear-gradient(135deg, #1B3380, #2E63D9 50%, #00C4B8)
  color: white
  rounded-full
  px-8 py-4 (large) / px-6 py-3 (medium) / px-4 py-2 (small)
  font: Plus Jakarta Sans, semibold, 16px
  hover: translateY(-2px) + shadow-xl + shadow-glow
  transition: all 0.25s ease

Ghost (outlined):
  background: transparent
  border: 1.5px solid #1B3380
  color: #1B3380
  same sizing/radius
  hover: background: rgba(27,51,128,0.06)

Teal text link:
  background: none, no border
  color: #00C4B8
  font-semibold
  hover: underline
```

---

## 3. Logo & Brand Assets

The nWorks logo is a lowercase **"n."** (letter n + period) rendered as a dual-tone gradient mark:
- **Left vertical stroke:** Layered — deep navy `#1B3380` behind royal blue `#2E63D9`
- **Right arch:** Vibrant teal `#00C4B8` flowing from arch-top to base
- **Terminal dot:** Teal `#00C4B8`

Place as SVG at `public/logo.svg`. Create a white version `public/logo-white.svg` (all paths white).

**Logo usage:**
- Light backgrounds: full-color SVG
- Dark/gradient backgrounds: white SVG
- Favicon: a teal circle with white "n" — or just use the teal dot from the logo

---

## 4. Global Layout Components

### 4.1 Navbar

```
Position: fixed top-0 left-0 right-0, z-50
Height: 72px

INITIAL STATE:
  background: transparent
  border: none
  shadow: none

SCROLLED STATE (after 80px scroll — applied via JS class .nav-scrolled):
  background: rgba(255, 255, 255, 0.92)
  backdrop-filter: blur(12px) saturate(180%)
  border-bottom: 1px solid #E2E8F0
  box-shadow: 0 1px 8px rgba(27, 51, 128, 0.06)

LAYOUT (desktop):
  [Logo — left]          [Nav links — center-right]          [CTA Button — far right]

NAV LINKS (Plus Jakarta Sans, 15px, weight 500, color #334155):
  Features | Industries ▾ | Mobile Workforce | Payroll & Compliance | About | Contact

  Industries DROPDOWN (on hover):
    Card — white bg, shadow-xl, rounded-2xl, border: 1px solid #E2E8F0, p-4, min-w-[220px]
    Items: Security Teams | Cleaning Companies | Labour Hire
    Each: Icon (16px, brand-teal) + label + short sublabel (11px slate-400)
    GSAP: opacity 0→1, y:-8→0, duration 0.2, ease "power2.out" on hover

  Active/hover link: color #00C4B8

CTA BUTTON (far right):
  Text: "Book a Demo"
  Style: Primary gradient button (medium size: px-5 py-2.5)

MOBILE (<768px):
  Hamburger (3 bars, 24px) — positioned top-right, 44px tap target
  Icon animates to X on open (GSAP, stagger bars)
  Full-screen overlay — background rgba(15,23,42,0.97), z-60
  Nav links stack vertically — stagger slide-in from right
  Close button top-right
```

### 4.2 Footer

```
Background: #0F172A
Padding: pt-16 pb-8

LAYOUT: 4-column grid (desktop), 2-col (tablet ≥640px), 1-col (mobile)
Max-width: 1200px, centered

COLUMN 1 — Brand:
  Logo (white SVG, height 36px)
  Tagline (mt-4): "Workforce operations software for shift-based businesses."
    Inter 14px, color #94A3B8, max-w-xs, line-height 1.6
  Social row (mt-6): LinkedIn icon, Twitter/X icon
    Icons: Lucide, 18px, color #475569 → #FFFFFF on hover, transition 0.2s

COLUMN 2 — Platform (heading style: UPPERCASE, 11px, letter-spacing 0.1em, color #475569):
  Heading: "PLATFORM"
  Links (Inter 14px, color #94A3B8 → #FFFFFF on hover):
    Features | Mobile Workforce | Payroll & Compliance | Security & Trust

COLUMN 3 — Industries:
  Heading: "INDUSTRIES"
  Links: Security Teams | Cleaning Companies | Labour Hire

COLUMN 4 — Company:
  Heading: "COMPANY"
  Links: About | Pricing | Contact | Privacy Policy | Terms of Service

BOTTOM BAR (border-top: 1px solid #1E293B, mt-12, pt-6):
  Left: "© 2025 nWorks. Built by On5 Solutions." (Inter 13px, #475569)
  Right: "hello@nworks.online  ·  1300 702 830" (Inter 13px, #475569)
  On mobile: stacked, center-aligned

GSAP (ScrollTrigger):
  Columns: y:30→0, opacity:0→1, stagger:0.1, duration:0.6
  Trigger: "top 85%"
```

---

## 5. Reusable Section Components

### SectionHeader (used on every section):
```jsx
// Props: eyebrow (string), heading (string), lead (string), centered (bool)
<div className={centered ? "text-center max-w-2xl mx-auto" : ""}>
  <span className="eyebrow-badge">{eyebrow}</span>   {/* pill: border, bg-subtle, brand-blue text */}
  <h2 className="mt-4 gradient-text-partial">{heading}</h2>  {/* first 2-3 words plain, rest gradient */}
  {lead && <p className="mt-5 p-lead text-body">{lead}</p>}
</div>
```

### FeatureCard:
```jsx
// Props: icon (Lucide), iconColor, title, body, tags (optional)
<div className="card group">
  <div className="icon-wrap">{icon}</div>   {/* 48x48, rounded-xl, bg-subtle */}
  <h4 className="mt-4">{title}</h4>
  <p className="mt-2 text-body text-sm">{body}</p>
  {tags && <div className="tags-row mt-4">{tags.map(t => <span className="tag">{t}</span>)}</div>}
</div>
```

---

## 6. Pages — Full Content & Structure

---

### PAGE 1: Home  `/`

---

#### Section 1.1 — Hero

```
LAYOUT: full viewport height (min-h-screen), flex flex-col items-center justify-center
Background: white
Text alignment: center
Max-width: max-w-4xl mx-auto px-6

VISUAL ELEMENT (background, non-interactive):
  Large gradient orb — position: absolute, top: -20%, right: -15%, z-index: 0
  Width: 600px, Height: 600px
  Background: radial-gradient(ellipse, rgba(46,99,217,0.12) 0%, rgba(0,196,184,0.08) 50%, transparent 70%)
  filter: blur(60px)
  pointer-events: none
  GSAP: slow infinite drift (see animation catalog §7 item #12)

CONTENT (z-index: 1, relative):

  EYEBROW BADGE:
    Text: "Workforce Management Software"
    Style: display inline-block, border: 1px solid #E2E8F0, background: #F8FAFC,
           color: #2E63D9, Inter 12px, uppercase, letter-spacing 0.1em, px-4 py-1.5, rounded-full

  H1 (mt-6):
    Text: "Complete Workforce Control for Shift-Based Teams"
    Style: Plus Jakarta Sans, 64px, weight 800, color #0F172A, letter-spacing -0.02em, line-height 1.1
    SPECIAL: Apply .gradient-text to the words "Workforce Control" only
    Wrap H1 in: <h1 ref={headlineRef}> for SplitText

  SUBHEADLINE (mt-6):
    Text: "One connected platform to schedule shifts, track attendance, manage compliance, and prepare payroll — whether your teams are in the office or out in the field."
    Style: Inter, 20px, weight 400, color #475569, max-width: 600px, mx-auto, line-height 1.7

  CTA ROW (mt-10, flex gap-4 justify-center flex-wrap):
    Button 1 (Primary): "Book a Free Demo"
    Button 2 (Ghost):   "Explore Features →"

  TRUST STRIP (mt-8, flex flex-wrap gap-x-6 gap-y-2 justify-center):
    Items: "✓ Australian Data Storage" | "✓ Offline Capable" | "✓ Built by On5" | "✓ No Setup Fees"
    Style: Inter 13px, color #64748B
    Checkmarks: Lucide CheckCircle2, 14px, color #00C4B8, inline mr-1.5

GSAP (plays on page mount, no ScrollTrigger):
  1. eyebrow:        from {opacity:0, y:20} → to {opacity:1, y:0}   dur:0.6  delay:0.2
  2. h1 .word:       from {opacity:0, y:40} stagger:0.05             dur:0.7  delay:0.5  ease:"power3.out"
  3. subheadline:    from {opacity:0, y:20}                          dur:0.6  delay:1.0
  4. cta buttons:    from {opacity:0, y:16} stagger:0.15             dur:0.5  delay:1.2
  5. trust items:    from {opacity:0}       stagger:0.08             dur:0.4  delay:1.5
```

---

#### Section 1.2 — Stats Bar

```
LAYOUT: full width, bg-surface (#F8FAFC)
Border-top + border-bottom: 1px solid #E2E8F0
Padding: py-12

CONTENT: flex row, justify-between, max-w-4xl mx-auto px-6
On mobile: 2x2 grid

4 STATS:
  1. Number: "1M+"     Label: "Users Across On5 Products"
  2. Number: "3"       Label: "Industries Supported"
  3. Number: "100%"    Label: "Australian Data Storage"
  4. Number: "1"       Label: "Connected Platform"

Each stat:
  Number: Plus Jakarta Sans, 48px, weight 800, .gradient-text class
  Label:  Inter, 14px, weight 500, color #64748B, mt-1, text-center

GSAP (ScrollTrigger "top 80%"):
  Each stat: y:30→0, opacity:0→1, stagger:0.15, dur:0.6
  Counter animation on numbers (use gsap countTo or manual tween on innerText)
```

---

#### Section 1.3 — Platform Overview ("Built to reduce admin")

```
LAYOUT: py-24, bg-white
Max-width container

HEADER (left-aligned):
  Eyebrow: "THE PLATFORM"
  H2: "Built to reduce admin and improve control"
      → "reduce admin" uses .gradient-text
  Lead (mt-5, max-w-xl): "nWorks brings together the core tools shift-based businesses need — from scheduling and staff management to mobile check-ins, site forms, audit reporting, and payroll preparation — in one connected system."

BELOW HEADER: 2-column grid (lg:grid-cols-2, gap-12) on desktop, stacked on mobile:

  LEFT COLUMN:
    (contains header from above)
    CTA text link (mt-8): "See all features →" — Inter 15px, color #00C4B8, font-semibold

  RIGHT COLUMN: 2×2 card grid (grid-cols-2, gap-4)
    Card 1 — Shift Scheduling:
      Icon: Calendar (Lucide, 24px, color #00C4B8)
      Title: "Shift Scheduling"
      Body: "Assign staff to sites, manage rosters, and view shift coverage at a glance."

    Card 2 — Mobile Check-In:
      Icon: Smartphone (Lucide, 24px, color #2E63D9)
      Title: "Mobile Check-In"
      Body: "Field workers check in and out on their phone — GPS-verified, timestamped."

    Card 3 — Digital Forms:
      Icon: ClipboardList (Lucide, 24px, color #00C4B8)
      Title: "Digital Forms & Audits"
      Body: "Replace paper forms with digital workflows. Collect signatures, photos, and site data."

    Card 4 — Payroll Prep:
      Icon: CreditCard (Lucide, 24px, color #1B3380)
      Title: "Payroll Preparation"
      Body: "Timesheet data flows directly to payroll review. Export-ready in minutes."

  Card style:
    background: white
    border: 1px solid #E2E8F0
    border-radius: 16px
    padding: 24px
    hover: border-color #00C4B8, shadow-card, translateY(-4px), transition 0.3s ease

GSAP (ScrollTrigger "top 80%"):
  Left text: x:-40→0, opacity:0→1, dur:0.8, ease:"power2.out"
  Cards: y:30→0, opacity:0→1, stagger:0.12, dur:0.6 (delay after left text)
```

---

#### Section 1.4 — Feature Deep-Dives (alternating rows)

```
LAYOUT: py-24, bg-surface
Max-width container

ROW 1 — Mobile Offline Workflows (text LEFT, visual RIGHT):
  LEFT (text):
    Eyebrow: "MOBILE WORKFORCE"
    H3: "Works where your teams work — even without signal"
    Body: "Our mobile app is built for real operating conditions. Staff can complete check-ins, site forms, patrol logs, and audits in offline mode. Everything syncs automatically when connection is restored."
    Bullets (Lucide CheckCircle2, 14px teal + Inter 15px #334155):
      • No missed check-ins due to connectivity gaps
      • Patrol records captured with GPS waypoints
      • Digital forms with photo and signature attachments
      • Instant office visibility once synced
    CTA text link: "Learn about Mobile Workforce →"

  RIGHT (visual):
    Abstract phone mockup — CSS only:
      Outer container: 280×520px, rounded-[40px], border: 2px solid transparent
      Background-image: linear-gradient(white, white), linear-gradient(135deg, #2E63D9, #00C4B8)
      background-clip: padding-box, border-box (gradient border trick)
      box-shadow: shadow-xl
    Inner content: simple wireframe blocks (3-4 gray rounded rectangles of varying widths) to suggest UI

ROW 2 — Payroll & Compliance (visual LEFT, text RIGHT):
  RIGHT (text):
    Eyebrow: "PAYROLL & COMPLIANCE"
    H3: "From worked hours to payroll — without the spreadsheets"
    Body: "Timesheet data captured in the field flows directly into your payroll review. Every shift, site, and worker accounted for — with a full audit trail of forms, signatures, and patrol logs attached."
    Bullets:
      • Consolidated timesheet view by site and staff
      • One-click payroll export
      • Full compliance audit history
      • Proof-of-work attached to every shift
    CTA text link: "Explore Payroll & Compliance →"

  LEFT (visual):
    Abstract dashboard card — CSS only:
      Container: 380×280px, bg-white, rounded-2xl, border: 1px solid #E2E8F0, shadow-xl, p-6
      Inside: "Payroll Summary" label (Inter 12px, slate-400)
      3 horizontal bars (CSS divs) in brand colors — widths 85%, 60%, 40%, heights 12px, rounded-full, mt-3
      Color: bar1 brand-navy, bar2 brand-blue, bar3 brand-teal
      Labels left: "Security Teams", "Cleaning", "Labour Hire" — Inter 12px, slate-500

GSAP (per row, ScrollTrigger "top 75%"):
  Row 1: text x:-60→0 dur:0.8; visual x:60→0 dur:0.8 delay:0.15
  Row 2: text x:60→0 dur:0.8; visual x:-60→0 dur:0.8 delay:0.15
  All: opacity:0→1, ease:"power2.out"
```

---

#### Section 1.5 — Industries

```
LAYOUT: py-24, bg-white
Max-width container

HEADER (centered):
  Eyebrow: "INDUSTRIES"
  H2: "Built for security, cleaning, and labour hire"
  Lead: "nWorks is designed for businesses that manage people, shifts, and site activity every day — in environments that demand reliability and compliance."

3-COLUMN CARD GRID (mt-16, grid-cols-3 desktop, grid-cols-1 mobile, gap-8):

  Card 1 — Security:
    Top accent bar: height 4px, width 100%, background brand-gradient, rounded-none (flush top)
    Icon: Shield (Lucide, 32px, color #1B3380)
    Title (mt-4): "Security Teams"  — Plus Jakarta Sans, 20px, weight 700
    Body (mt-2): "Manage guards, patrol routes, incident reports, and site attendance from a single connected platform. Purpose-built for accountability."
    Tags row (mt-4, flex flex-wrap gap-2):
      Tags: "Guard Management" | "Patrol Tracking" | "Incident Forms" | "Compliance"
      Tag style: bg-subtle, color #475569, Inter 12px, px-3 py-1, rounded-full, border: 1px solid #E2E8F0
    CTA link (mt-6): "Explore Security →" — color #00C4B8, font-semibold

  Card 2 — Cleaning:
    Icon: Sparkles (Lucide, 32px, color #00C4B8)
    Title: "Cleaning Companies"
    Body: "Schedule cleaners, run quality audits, capture signatures, and manage payroll workflows — all without paper."
    Tags: "Site Scheduling" | "Quality Audits" | "Attendance" | "Payroll Prep"
    CTA: "Explore Cleaning →"

  Card 3 — Labour Hire:
    Icon: Users (Lucide, 32px, color #2E63D9)
    Title: "Labour Hire"
    Body: "Coordinate placements, track staff across multiple client sites, maintain worker profiles, and prepare payroll with clean, exportable timesheets."
    Tags: "Placements" | "Multi-site" | "Timesheets" | "Visibility"
    CTA: "Explore Labour Hire →"

Card style:
  background: white
  border: 1px solid #E2E8F0
  border-radius: 20px
  overflow: hidden (so top accent bar sits flush)
  padding: 32px (inside, below accent bar)
  hover: box-shadow shadow-xl, translateY(-6px), border-color transparent
  transition: 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)

GSAP (ScrollTrigger "top 75%"):
  Cards: y:50→0, opacity:0→1, scale:0.97→1, stagger:0.15, dur:0.65
```

---

#### Section 1.6 — Offline Capability Banner

```
LAYOUT: full-bleed (no max-width container), py-20
Background: brand-gradient (linear-gradient(135deg, #1B3380 0%, #2E63D9 45%, #00C4B8 100%))

CONTENT (max-w-3xl mx-auto px-6, text-center):
  Icon: WifiOff (Lucide, 40px, white)
  H2 (mt-6, white, Plus Jakarta Sans 48px weight 700):
    "Built for the field. Works without signal."
  Body (mt-6, white/80%, Inter 18px, max-w-xl mx-auto):
    "In security, cleaning, and labour hire, connectivity can't be guaranteed. nWorks mobile app stores data locally and syncs seamlessly — so your teams never have to stop working."
  Button (mt-10):
    Background: white, color: #1B3380, rounded-full, px-8 py-4, Plus Jakarta Sans semibold 16px
    Hover: background #F8FAFC, translateY(-2px)
    Text: "See How Offline Mode Works"

GSAP (ScrollTrigger scrub:true for parallax):
  Background y: 0→-30 (slow parallax, scrub:1)
  Content: opacity:0→1, y:30→0 on enter (no scrub)
```

---

#### Section 1.7 — Testimonials

```
LAYOUT: py-24, bg-surface (#F8FAFC)
Max-width container

HEADER (centered):
  Eyebrow: "WHAT TEAMS SAY"
  H2: "Built for operations teams who need it to just work"

3-COLUMN GRID (mt-16, grid-cols-3 desktop, grid-cols-1 mobile, gap-6):

  Card 1:
    Stars: 5× Lucide Star (16px, filled, color #F59E0B)
    Quote: "nWorks completely replaced our paper-based patrol logs. Our guards love the app and our clients get better reports."
    Name: "Operations Manager"
    Company: "National Security Services"

  Card 2:
    Stars: 5
    Quote: "Scheduling 80 cleaning staff across 40 sites used to take hours. With nWorks it takes minutes and the audit trail is automatic."
    Name: "General Manager"
    Company: "Commercial Cleaning Co."

  Card 3:
    Stars: 5
    Quote: "The offline capability was the deciding factor for us. Our teams work in remote areas and have never had an issue."
    Name: "Workforce Director"
    Company: "Labour Hire Solutions"

Card style:
  background: white
  border: 1px solid #E2E8F0
  border-radius: 20px
  padding: 32px
  position: relative
  Opening quote mark (::before or absolute div):
    content: '"'
    font-size: 100px
    color: #00C4B8
    opacity: 0.1
    position: absolute, top: 8px, left: 16px
    font-family: Georgia, serif
    line-height: 1
  Stars row: mt-0 (top)
  Quote (mt-4): Inter, 16px, italic, color #334155, line-height 1.7
  Name (mt-6): Plus Jakarta Sans, 15px, weight 600, color #0F172A
  Company: Inter, 13px, color #64748B, mt-0.5

GSAP (ScrollTrigger "top 80%"):
  Cards: y:40→0, opacity:0→1, stagger:0.15, dur:0.6
```

---

#### Section 1.8 — Final CTA

```
LAYOUT: py-24, bg-white
Max-width container

CONTENT (max-w-3xl mx-auto):
  Container box:
    background: linear-gradient(to bottom right, #F0F7FF, #F0FDFB)
    border: 1px solid #E2E8F0
    border-radius: 32px
    padding: 64px 48px (desktop) / 40px 24px (mobile)
    text-align: center

  H2 (Plus Jakarta Sans 40px weight 700 #0F172A):
    "Ready to run your workforce with more control and less admin?"

  Body (mt-5, Inter 18px, #475569, max-w-lg mx-auto):
    "Book a free demo to see how nWorks can fit your operations. We'll walk you through shift scheduling, mobile workflows, and compliance reporting — tailored to your industry."

  CTA row (mt-10, flex gap-4 justify-center flex-wrap):
    Primary: "Book a Free Demo"
    Ghost:   "Talk to Sales"

  Fine print (mt-6, Inter 13px, #94A3B8):
    "No setup fees. Australian support team. Data stored locally."

GSAP (ScrollTrigger "top 80%"):
  Container: scale:0.97→1, opacity:0→1, y:30→0, dur:0.7
```

---

### PAGE 2: Features  `/features`

```
HERO (same structure as home hero but smaller — py-32 not full-screen):
  Eyebrow: "THE PLATFORM"
  H1: "Features built for shift-based operations"
  Lead: "From scheduling and field workflows to forms, patrols, and payroll preparation, nWorks gives your team one connected platform to manage day-to-day operations."
  CTA: "Book a Demo" (primary button)
  Background: white + small gradient orb top-right

──────────────────────────────────────────────────────────
6 FEATURE SECTIONS (alternating layout — odd: text left, visual right / even: visual left, text right):
Each section: py-20, border-bottom: 1px solid #F1F5F9, alternating bg-white and bg-surface

FEATURE 1 — Shift Scheduling (text left):
  Icon: Calendar (Lucide, 48px, color #00C4B8)
  H3: "Plan shifts and manage rosters without spreadsheets"
  Body: "Create site shifts, assign guards or cleaners, manage subcontractors, and handle roster changes from a clean dashboard. Auto-sync schedules to your team's mobile app."
  Bullets (CheckCircle2, teal):
    • Drag-and-drop shift builder
    • Subcontractor and multi-site management
    • Real-time coverage visibility
    • Automated shift reminders to staff

FEATURE 2 — Mobile Check-In/Out (text right):
  Icon: Smartphone (Lucide, 48px, color #2E63D9)
  H3: "GPS-verified attendance tracking in real time"
  Body: "Field workers check in when shifts start and out at the end using the nWorks mobile app. No more buddy punching. Attendance logs flow instantly to the office dashboard."
  Bullets:
    • GPS location capture on check-in
    • Photo verification (optional)
    • Instant office visibility
    • Automatic timesheet population

FEATURE 3 — Digital Forms & Audits (text left):
  Icon: ClipboardCheck (Lucide, 48px, color #00C4B8)
  H3: "Replace paper forms with connected digital workflows"
  Body: "Build custom mobile forms for daily reports, quality checks, incident logs, and safety audits. Workers can collect signatures, attach photos, and submit site data on the go."
  Bullets:
    • Custom form builder (no code)
    • Photo and signature capture
    • Score-based quality audits
    • Searchable digital archive

FEATURE 4 — Patrol & Checkpoint Tracking (text right):
  Icon: MapPin (Lucide, 48px, color #1B3380)
  H3: "Tamper-proof patrol records for every site"
  Body: "Map checkpoints and assign patrol routes. Guards record each checkpoint in the app, creating a real-time audit trail that strengthens accountability and client reporting."
  Bullets:
    • QR/NFC checkpoint scanning
    • GPS waypoint recording
    • Offline patrol capture
    • Exportable patrol reports

FEATURE 5 — Payroll Workflows (text left):
  Icon: DollarSign (Lucide, 48px, color #00C4B8)
  H3: "From worked hours to payroll — fast"
  Body: "All worked hours flow into a consolidated timesheet view. Review by site, staff member, or pay period. Export to your payroll system or accountant with a single click."
  Bullets:
    • Automatic timesheet aggregation
    • Site-level and staff-level views
    • Multi-rate pay support
    • One-click payroll export

FEATURE 6 — Offline Mode (text right):
  Icon: WifiOff (Lucide, 48px, color #2E63D9)
  H3: "Reliable in the field — with or without a signal"
  Body: "The nWorks mobile app is designed for real operating conditions. Staff complete forms, check-ins, and patrols in low-signal environments. All data syncs automatically when connection is restored."
  Bullets:
    • Full offline functionality
    • Automatic background sync
    • No data loss guaranteed
    • Works in remote or basement environments

For all alternating sections, the "visual" side is:
  An abstract CSS card/device mockup (no real images):
  - Rounded rectangle (20px radius), gradient border (brand colors), white fill
  - Inner content: 2-3 gray rounded bars (wireframe style) to suggest UI
  - Box-shadow: shadow-xl

GSAP (each section, ScrollTrigger "top 75%"):
  Text side: x:±50→0, opacity:0→1, dur:0.8
  Visual side: x:∓50→0, opacity:0→1, dur:0.8, delay:0.15
──────────────────────────────────────────────────────────
Bottom: reuse Final CTA section (same as home §1.8)
```

---

### PAGE 3: Industries  `/industries`

```
HERO:
  H1: "Built for shift-based businesses"
  Lead: "nWorks is purpose-built for three industries that share one challenge: managing distributed workforces, compliance requirements, and field operations at scale."

3 LARGE INDUSTRY PANELS (full-width, alternating layout, each panel min-h-[480px]):

PANEL 1 — Security (text left, accent right):
  Left half (text, pl-[10vw] pr-16 py-24):
    Eyebrow: "SECURITY"
    H2: "Security workforce software built for modern operations"
    Body: "Manage security guards, shift schedules, patrol routes, incident reports, and compliance from one connected platform. Give your operations team total visibility."
    CTA: "Security Solutions →" (brand-teal link)
  Right half: background linear-gradient(135deg, rgba(27,51,128,0.06), rgba(46,99,217,0.04))
    Large Shield icon (Lucide, 200px, color rgba(27,51,128,0.08)) centered

PANEL 2 — Cleaning (reversed, bg-surface):
  Right half (text, pr-[10vw] pl-16 py-24):
    Eyebrow: "CLEANING"
    H2: "Cleaning software for site teams, audits, and payroll workflows"
    Body: "Coordinate cleaners, run quality audits, capture signatures, and manage payroll — without paper. Purpose-built for cleaning operations at scale."
    CTA: "Cleaning Solutions →"
  Left half: background rgba(0,196,184,0.05)
    Large Sparkles icon (200px, color rgba(0,196,184,0.1)) centered

PANEL 3 — Labour Hire (text left):
  Left half (text):
    Eyebrow: "LABOUR HIRE"
    H2: "Labour hire workforce software for placements, attendance, and payroll readiness"
    Body: "Manage staff placements across multiple client sites. Track attendance, maintain worker profiles, review timesheets, and prepare payroll — from one system."
    CTA: "Labour Hire Solutions →"
  Right half: background rgba(46,99,217,0.05)
    Large Users icon (200px, color rgba(46,99,217,0.08)) centered

GSAP (each panel, ScrollTrigger "top 75%"):
  Text: x:±60→0, opacity:0→1, dur:0.8
  Icon: scale:0.8→1, opacity:0→0.1, dur:1.2
```

---

### PAGE 4: Industries — Security  `/industries/security`

```
HERO:
  Eyebrow: "SECURITY TEAMS"
  H1: "Security Workforce Software Built for Modern Operations"
  Lead: "Guard management, patrol tracking, and compliance — all handled in one connected system."
  CTA: "Book a Demo" (primary)

PROBLEM STATEMENT (py-16, bg-surface, max-w-3xl mx-auto text-center):
  H3: "The challenge with paper-based security operations"
  Body: "Modern security operations demand real-time oversight of guard activity, tamper-proof patrol records, and instant incident reporting. Paper logs and manual checklists introduce gaps that put compliance and client trust at risk."

6 CAPABILITIES (grid-cols-2 desktop, grid-cols-1 mobile, gap-6, py-20):
  Each: Icon (Lucide, 32px) + H4 + body paragraph

  1. Icon: Calendar (brand-teal)
     H4: "Shift & Guard Scheduling"
     Body: "Assign officers to sites and shifts. Manage sub-contractors and fill gaps instantly. Full roster view across all sites."

  2. Icon: MapPin (brand-navy)
     H4: "Mobile Checkpoint Patrols"
     Body: "Guards scan QR/NFC checkpoints on patrol. GPS-verified, offline-capable, tamper-proof records auto-submitted to the office."

  3. Icon: ClipboardList (brand-teal)
     H4: "Digital Incident & Site Forms"
     Body: "Incident reports, inspections, and handover notes filled digitally with photos and signatures. No more lost paperwork."

  4. Icon: Eye (brand-blue)
     H4: "Real-Time Attendance"
     Body: "Live dashboard view of who's on site, who's checked in, and who's overdue — updated in real time from the field."

  5. Icon: ShieldCheck (brand-navy)
     H4: "Compliance Reporting"
     Body: "Full audit trail of patrols, incidents, and forms. Export client-ready compliance reports with a single click."

  6. Icon: WifiOff (brand-blue)
     H4: "Offline Reliability"
     Body: "Full functionality in low-signal buildings, remote sites, and underground locations. Data syncs automatically."

TESTIMONIAL (py-16, bg-surface):
  Large quote: "nWorks gave us total oversight of our field teams. Our reports to clients are now automated and error-free."
  Attribution: "— Operations Manager, National Security Services"
  Style: max-w-2xl mx-auto text-center, Plus Jakarta Sans, 24px italic, #334155
  Quote marks: large decorative, brand-teal

BOTTOM CTA: reuse Final CTA component
```

---

### PAGE 5: Industries — Cleaning  `/industries/cleaning`

```
HERO:
  Eyebrow: "CLEANING COMPANIES"
  H1: "Cleaning Software for Site Teams, Audits, and Payroll Workflows"
  Lead: "Coordinate cleaners, run quality audits, capture signatures, and manage payroll — all without paper."
  CTA: "Request a Demo"

PROBLEM STATEMENT:
  H3: "Managing cleaning crews is an admin-heavy challenge"
  Body: "Managing cleaning crews across multiple sites is an administrative challenge. Missed audits, payroll discrepancies, and incomplete site records are common — and costly. nWorks solves this from one connected platform."

6 CAPABILITIES:
  1. Icon: Calendar (brand-teal)
     H4: "Staff Scheduling"
     Body: "Build rosters for multiple sites and shifts. Handle part-timers, casuals, and contract staff from one view."

  2. Icon: ClipboardCheck (brand-teal)
     H4: "Quality Audits"
     Body: "Score-based digital audit forms for site inspections. Photos, signatures, and instant records — no paper required."

  3. Icon: Smartphone (brand-blue)
     H4: "Attendance Tracking"
     Body: "GPS mobile check-in and check-out for every shift, on every site. Accurate records flowing straight to the office."

  4. Icon: DollarSign (brand-teal)
     H4: "Payroll Preparation"
     Body: "Aggregate worked hours by site and staff. Export payroll data in minutes — no manual spreadsheets."

  5. Icon: BarChart2 (brand-navy)
     H4: "Client Reporting"
     Body: "Generate clean site reports with audit scores and attendance records. Professional, client-ready, exportable."

  6. Icon: FileText (brand-blue)
     H4: "Forms & Incidents"
     Body: "Log site issues, maintenance requests, and client notes digitally on the go. Searchable and date-stamped."

TESTIMONIAL:
  Quote: "Scheduling 80 cleaning staff across 40 sites used to take hours. With nWorks it takes minutes and the audit trail is automatic."
  Attribution: "— General Manager, Commercial Cleaning Co."

BOTTOM CTA: Final CTA component
```

---

### PAGE 6: Industries — Labour Hire  `/industries/labour-hire`

```
HERO:
  Eyebrow: "LABOUR HIRE"
  H1: "Labour Hire Workforce Software for Placements, Attendance, and Payroll Readiness"
  Lead: "Manage staff placements across multiple client sites — with full visibility and payroll-ready timesheets."
  CTA: "Talk to Sales"

PROBLEM STATEMENT:
  H3: "Labour hire complexity demands better tools"
  Body: "Labour hire businesses manage workers across dozens of client sites. Tracking placements, ensuring compliance, and preparing accurate payroll manually creates risk and overhead. nWorks brings it all together."

6 CAPABILITIES:
  1. Icon: Briefcase (brand-blue)
     H4: "Placement Management"
     Body: "Assign workers to client sites and shifts. Track placement history and availability across your entire workforce."

  2. Icon: LayoutDashboard (brand-navy)
     H4: "Multi-Site Visibility"
     Body: "Dashboard view across all client sites, all workers, all shifts — updated in real time."

  3. Icon: Smartphone (brand-teal)
     H4: "Mobile Attendance"
     Body: "Workers check in and out on-site from their phone. GPS-verified. Accurate records, every time."

  4. Icon: User (brand-blue)
     H4: "Worker Profiles"
     Body: "Maintain licence records, certifications, and induction history digitally. Always audit-ready."

  5. Icon: Clock (brand-teal)
     H4: "Timesheet Review"
     Body: "Consolidated worked hours by worker, site, and pay period. Clear totals, no discrepancies."

  6. Icon: Download (brand-navy)
     H4: "Payroll Export"
     Body: "Export clean payroll data with full timesheet breakdown. One click from review to your payroll system."

TESTIMONIAL:
  Quote: "The offline capability was the deciding factor. Our teams work in remote areas and have never had an issue."
  Attribution: "— Workforce Director, Labour Hire Solutions"

BOTTOM CTA: Final CTA component
```

---

### PAGE 7: Mobile Workforce  `/mobile-workforce`

```
HERO:
  Eyebrow: "MOBILE APP"
  H1: "A Mobile Workforce App Built for the Field"
  Lead: "Give your field teams the tools to check in, complete forms, record patrols, and work offline — all from one app."
  CTA: "Book a Demo"
  Visual: Large CSS phone mockup (280×520px, gradient border, white fill, inner wireframe bars)

MOBILE CAPABILITIES (6-card grid, same style as features page):
  1. Icon: LogIn (brand-teal)       H4: "GPS Check-In/Out"                Body: "Workers check in and out with GPS location capture. Instant office visibility."
  2. Icon: ClipboardList (brand-blue) H4: "Digital Forms"                 Body: "Complete site forms, audits, and reports on mobile. Photo and signature capture built in."
  3. Icon: WifiOff (brand-navy)     H4: "Offline Mode"                    Body: "Full functionality without signal. Data syncs automatically when back online."
  4. Icon: MapPin (brand-teal)      H4: "Patrol Checkpoints"              Body: "Scan QR/NFC checkpoints to record patrol activity. GPS-verified, tamper-proof."
  5. Icon: Eye (brand-blue)         H4: "Field-to-Office Visibility"      Body: "Managers see real-time field activity. No calls, no chasing — just live data."
  6. Icon: RefreshCw (brand-teal)   H4: "Background Sync"                 Body: "When connectivity returns, all offline data syncs in the background automatically."

OFFLINE HIGHLIGHT (full-bleed banner, brand-gradient bg, py-20):
  Icon: WifiOff (40px, white)
  H2 (white): "The only workforce app that works without signal"
  Body (white/80%): "Dead zones, basements, remote sites — nWorks mobile keeps working. Your teams keep working. Your records stay complete."
  CTA: white button → "See How It Works"

BOTTOM CTA: Final CTA component
```

---

### PAGE 8: Payroll & Compliance  `/payroll-compliance`

```
HERO:
  Eyebrow: "PAYROLL & COMPLIANCE"
  H1: "Payroll and Compliance Workflows in One Connected System"
  Lead: "Connect your field operations directly to payroll preparation. Every shift, every form, every patrol — all tracked, all exportable."
  CTA: "Book a Demo"

CONNECTED FLOW DIAGRAM (py-20, bg-surface):
  H3 (centered, mb-12): "What stays connected"
  5-step horizontal flow (flex row on desktop, stacked on mobile):
    Each step: Icon (Lucide 28px, brand-teal) + Step label + short description (11px, slate-400)
    Steps:
      [Shifts Scheduled] →→ [Staff Check In] →→ [Forms Completed] →→ [Timesheets Reviewed] →→ [Payroll Exported]
    Connecting arrows: dashed line SVG between each step, color #E2E8F0 → #00C4B8 on scroll
    GSAP: SVG stroke-dashoffset animation (draw left to right on ScrollTrigger enter, dur:1.5)

6 FEATURE CARDS (same card style as industry capability grid):
  1. Icon: Clock (brand-teal)           H4: "Automatic Timesheet Aggregation"  Body: "Worked hours flow from field check-ins directly into a consolidated timesheet view. No manual entry."
  2. Icon: LayoutDashboard (brand-navy) H4: "Payroll Review Dashboard"          Body: "Review by site, staff member, or pay period. See totals, flag discrepancies, approve with confidence."
  3. Icon: DollarSign (brand-blue)      H4: "Multi-Rate Pay Support"            Body: "Handle different pay rates by site, role, or time of day. Award rate awareness built in."
  4. Icon: Download (brand-teal)        H4: "One-Click Payroll Export"          Body: "Export timesheet data in standard formats. Connects to your payroll system or accountant."
  5. Icon: ShieldCheck (brand-navy)     H4: "Compliance Audit Trail"            Body: "Every form, signature, patrol, and attendance record is stored and searchable. Always audit-ready."
  6. Icon: Paperclip (brand-blue)       H4: "Proof-of-Work Attachments"         Body: "Photos, signatures, and site notes attach directly to shifts. Complete records for every job done."

BOTTOM CTA: Final CTA component
```

---

### PAGE 9: Security & Trust  `/security-trust`

```
HERO:
  H1: "Built with Trust, Security, and Australian Confidence"
  Lead: "nWorks is built by On5 — a Melbourne-based Australian software company with a strong track record delivering secure, scalable operational software."

4 TRUST PILLARS (2×2 grid, py-20):
  Pillar 1 — Australian Data Storage:
    Icon: Server (Lucide, 40px, brand-teal)
    H3: "Australian Data Storage"
    Body: "All customer data is stored in Australian data centres. Fully compliant with Australian privacy law. Your data never leaves the country."

  Pillar 2 — Built by On5:
    Icon: Building2 (Lucide, 40px, brand-navy)
    H3: "Built by On5"
    Body: "nWorks is developed by On5 Solutions — a Melbourne-based software firm with 8+ years delivering enterprise operational apps. Not a side project."

  Pillar 3 — Proven at Scale:
    Icon: Users (Lucide, 40px, brand-blue)
    H3: "1M+ Users Served"
    Body: "On5's product suite has served over one million active users. When you choose nWorks, you get that track record behind you."

  Pillar 4 — Security-First Design:
    Icon: Lock (Lucide, 40px, brand-teal)
    H3: "Security-First Design"
    Body: "Role-based access, audit logging, and data encryption throughout. Built with security and governance at the core."

Pillar card style: white, border, rounded-2xl, p-8, hover shadow-lg

ENGINEERING DEPTH SECTION (py-20, bg-surface, max-w-3xl mx-auto):
  H3: "Backed by broader product and engineering capability"
  Body: "nWorks isn't a niche scheduler. It's a mature product built by a veteran Australian software team. When you work with nWorks, you get the depth of On5's product and engineering capability behind every feature — plus ongoing support, iteration, and scale."
  Bullets:
    ✓ Experienced product & engineering team
    ✓ Strong delivery track record for operational software
    ✓ Built for ongoing support and iteration
    ✓ Handles large, distributed workforces at scale
    ✓ Backed by On5's full software delivery capability
```

---

### PAGE 10: About  `/about`

```
HERO:
  Eyebrow: "ABOUT NWORKS"
  H1: "The Team Behind nWorks"
  Lead: "nWorks is developed by On5 — a Melbourne-based Australian software company focused on building reliable, scalable digital products for operational teams."

TWO-COLUMN SECTION (py-24, grid-cols-2 desktop, stacked mobile, gap-16):

  LEFT COLUMN:
    H2: "Backed by broader product and engineering capability"
    Body: "On5 is not a startup — it's a mature software firm with a decade of experience building enterprise applications. When you choose nWorks, you get that depth of engineering, product thinking, and customer support behind it."
    Bullets (mt-6, space-y-3, CheckCircle2 teal icons):
      ✓ Australian company — designed, built, and supported in Melbourne
      ✓ Veteran product and engineering team
      ✓ Strong delivery track record for operational software
      ✓ Built for ongoing support, iteration, and scale
      ✓ 1M+ users served across On5's product suite
      ✓ Australian data storage — your data stays local

  RIGHT COLUMN: 2×2 stat card grid (gap-4)
    Stat 1: Number "8+"    / Label "Years of Experience"
    Stat 2: Number "1M+"   / Label "Users Served"
    Stat 3: Number "100%"  / Label "Australian Built"
    Stat 4: Number "3"     / Label "Industries Supported"
    Each stat card: bg-white, border, rounded-2xl, p-6, text-center
      Number: gradient-text, 48px, weight 800
      Label: slate-500, 14px

MISSION BLOCKQUOTE (full-bleed, brand-gradient bg, py-24, text-center, text-white):
  Large decorative quote mark (white, 100px, opacity 0.3)
  Blockquote text (Plus Jakarta Sans 28px italic weight 600 white max-w-3xl mx-auto):
    "We build software for the people who keep the world running — the guards on night shift, the cleaners before dawn, the labour hire manager coordinating 200 workers across 50 sites. nWorks is built for them."
  Attribution (mt-6, Inter 16px, white/70%): "— The On5 Team, Melbourne"
```

---

### PAGE 11: Pricing  `/pricing`

```
HERO (centered, py-24):
  Eyebrow: "PRICING"
  H1: "Simple, Transparent Pricing"
  Lead: "Choose the plan that fits your team. No hidden fees, no long-term lock-in."

3-COLUMN PRICING GRID (mt-16, grid-cols-3 desktop, grid-cols-1 mobile, gap-6, max-w-5xl mx-auto):

  CARD 1 — Starter:
    Top label: "Starter"  (Plus Jakarta Sans 20px weight 700)
    Price: "Contact Us"  (or placeholder "$10/user/mo")
    Sub-label: "For small teams getting started"  (slate-400 14px)
    Divider: 1px solid #E2E8F0
    Features list (mt-6, space-y-3, CheckCircle2 teal icons, Inter 14px):
      ✓ Shift scheduling
      ✓ Mobile check-in/out
      ✓ Basic digital forms
      ✓ Timesheet view
      ✓ Email support
    CTA (mt-8, full-width ghost button): "Get Started"

  CARD 2 — Professional (FEATURED):
    Style: gradient border (2px, brand-gradient), shadow-xl, scale-[1.03]
    Badge (top-right, absolute): "Most Popular"
      Background: brand-gradient, white text, Inter 11px, px-3 py-1, rounded-full
    Top label: "Professional"
    Price: "Contact Us"  (or "$20/user/mo")
    Sub-label: "For growing operations teams"
    Features:
      ✓ Everything in Starter
      ✓ Custom form builder
      ✓ Patrol & checkpoint tracking
      ✓ Payroll export workflows
      ✓ Quality audit reports
      ✓ Offline mobile mode
      ✓ Priority support
    CTA (full-width primary gradient button): "Book a Demo"

  CARD 3 — Enterprise:
    Top label: "Enterprise"
    Price: "Talk to Sales"
    Sub-label: "For large or multi-site businesses"
    Features:
      ✓ Everything in Professional
      ✓ API access
      ✓ Dedicated account manager
      ✓ Advanced analytics
      ✓ Custom integrations
      ✓ SLA support
    CTA (full-width ghost): "Contact Sales"

Pricing card base style:
  bg-white, border: 1px solid #E2E8F0, rounded-2xl, p-8, position: relative

──────────────────────────────────────────────────────────
FAQ ACCORDION (py-20, max-w-2xl mx-auto):
  H3 (centered mb-12): "Common Questions"

  5 accordion items (border-bottom: 1px solid #E2E8F0 per item):

  Q: "Is there a free trial?"
  A: "Yes — we offer a guided demo and trial period. Book a demo to get started and our team will set you up."

  Q: "Is my data stored in Australia?"
  A: "Yes. All customer data is stored in Australian data centres in compliance with Australian privacy law. Your data never leaves the country."

  Q: "Can I change plans later?"
  A: "Yes. Plans can be upgraded or changed at any time. Our team will help you through the transition without any disruption."

  Q: "What support do you offer?"
  A: "All plans include email support. Professional and Enterprise customers receive priority support with faster response SLAs and dedicated onboarding."

  Q: "Do you require long-term contracts?"
  A: "No long-term contracts required. Month-to-month billing is available, with discounts for annual plans."

  Each accordion item:
    Question row: flex between, Plus Jakarta Sans 17px weight 600, ChevronDown icon (brand-teal, 20px)
    Answer: Inter 15px, #475569, line-height 1.7, padding 0→full on open, overflow hidden
    GSAP: smooth height + opacity on open/close (see §7 item #10)

GSAP (ScrollTrigger):
  Pricing cards: y:40→0, opacity:0→1, stagger:0.15
  Center card: scale:0.98→1.03 with delay for featured emphasis
──────────────────────────────────────────────────────────
BOTTOM CTA: Final CTA component
```

---

### PAGE 12: Contact  `/contact`

```
HERO (py-20, text-center):
  Eyebrow: "CONTACT"
  H1: "Talk to the nWorks Team"
  Lead: "Whether you manage security personnel, cleaning crews, or labour-hire staff — nWorks is designed to simplify your operations. Let's show you how."

TWO-COLUMN LAYOUT (py-16, grid-cols-[1fr_1.5fr] desktop, stacked mobile, gap-12, max-w-5xl mx-auto):

  LEFT COLUMN:

    INFO CARD (bg-white, border, rounded-2xl, p-8, shadow-card):
      Row 1: Mail icon (brand-teal, 20px) + "Email us" label (Inter 13px slate-400) + "hello@nworks.online" (Inter 15px #0F172A font-medium, link with hover:text-brand-teal)
      Divider: 1px #F1F5F9
      Row 2: Phone icon + "Call us" + "1300 702 830"
      Divider
      Row 3: MapPin icon + "Location" + "On5 Solutions, Melbourne VIC, Australia"
      Divider
      Row 4: Clock icon + "Response time" + "We respond within 1 business day"

    BELOW CARD (mt-8):
      H4: "Australian-based support"
      Body: "Our team is based in Melbourne. When you contact us, you're talking to the people who built nWorks — not an outsourced support desk."

  RIGHT COLUMN:

    CONTACT FORM (bg-white, border: 1px solid #E2E8F0, rounded-2xl, p-10, shadow-lg):
      Heading (Plus Jakarta Sans 22px weight 700, mb-6): "Book a Demo"

      Form fields (React Hook Form + Zod):
        Row 1 (grid-cols-2 gap-4): First Name* | Last Name*
        Row 2 (full): Email Address*  (type="email")
        Row 3 (full): Company Name*
        Row 4 (full): Industry — Select dropdown
          Options: "Security" | "Cleaning" | "Labour Hire" | "Other"
        Row 5 (full): Message (textarea, rows=4, placeholder: "Tell us about your operations...")

      Field style:
        label: Inter 13px, weight 500, color #334155, mb-1.5, block
        input/textarea: w-full, border: 1px solid #E2E8F0, rounded-xl, px-4 py-3,
                        Inter 15px, color #0F172A, focus:border-brand-teal focus:ring-2
                        focus:ring-brand-teal/20, transition 0.2s, outline-none
        error state: border-error, text-error below field, 12px

      Submit button (mt-8, full-width, primary gradient): "Request a Demo"

      Fine print (mt-4, Inter 12px, #94A3B8, text-center):
        "By submitting this form you agree to our Privacy Policy. We'll never share your data."

GSAP:
  Left col: x:-40→0, opacity:0→1, dur:0.7
  Right col: x:40→0, opacity:0→1, dur:0.7, delay:0.15
  Field focus: border color animated (CSS transition handles this, no GSAP needed)
```

---

### PAGE 13: Privacy Policy  `/privacy-policy`
### PAGE 14: Terms of Service  `/terms-of-service`

```
Both pages: simple, clean legal page template
  Max-width: max-w-3xl mx-auto px-6 py-24
  H1: "Privacy Policy" / "Terms of Service"
  Last updated: "Last updated: 1 May 2025"
  Body: Inter 16px, #334155, line-height 1.8
  H2 sections: Plus Jakarta Sans 22px weight 700, mt-10 mb-3
  Placeholder content: "Replace this page with your final legal policy before launch."
  No GSAP on these pages — static only.
```

---

## 7. GSAP Animation Catalog

### Setup (mandatory)

```typescript
// lib/gsap.ts — register once, import everywhere
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

export { gsap, ScrollTrigger, SplitText };
```

```typescript
// In every component that uses GSAP:
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";

// NEVER put gsap code in useEffect — always useGSAP
```

### Reduced Motion Guard (apply before ALL animations)

```typescript
const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion) {
  // run GSAP animations
}
```

---

### Animation #1 — Navbar Scroll State

```typescript
ScrollTrigger.create({
  start: "top -80",
  onEnter: () => navEl.classList.add("nav-scrolled"),
  onLeaveBack: () => navEl.classList.remove("nav-scrolled"),
});
```

---

### Animation #2 — Hero Entry Sequence (page mount, no ScrollTrigger)

```typescript
useGSAP(() => {
  if (prefersReducedMotion) return;

  // SplitText on H1
  const split = new SplitText(headlineRef.current, { type: "words" });

  const tl = gsap.timeline({ delay: 0.15 });
  tl.from(eyebrowRef.current, { opacity: 0, y: 20, duration: 0.6, ease: "power2.out" })
    .from(split.words, { opacity: 0, y: 40, stagger: 0.05, duration: 0.7, ease: "power3.out" }, "-=0.3")
    .from(leadRef.current, { opacity: 0, y: 20, duration: 0.6 }, "-=0.4")
    .from(ctaRef.current.children, { opacity: 0, y: 16, stagger: 0.15, duration: 0.5 }, "-=0.3")
    .from(trustRef.current.children, { opacity: 0, stagger: 0.08, duration: 0.4 }, "-=0.2");

  return () => split.revert();
}, []);
```

---

### Animation #3 — Background Orb Drift

```typescript
useGSAP(() => {
  gsap.to(orbRef.current, {
    x: "+=25",
    y: "+=18",
    rotation: 360,
    duration: 35,
    repeat: -1,
    ease: "none",
    yoyo: false,
  });
}, []);
```

---

### Animation #4 — Stats Counter

```typescript
useGSAP(() => {
  if (prefersReducedMotion) return;

  statNumbers.forEach((el) => {
    const target = parseInt(el.dataset.target || "0");
    gsap.from(el, {
      textContent: 0,
      duration: 2,
      ease: "power1.out",
      snap: { textContent: 1 },
      scrollTrigger: { trigger: el, start: "top 85%" },
      onUpdate() {
        el.textContent = Math.round(parseFloat(el.textContent || "0")).toString();
      },
    });
  });
}, []);
```

---

### Animation #5 — Generic Scroll Fade-Up (most sections use this)

```typescript
// Apply class "anim-up" to any element that should fade+slide up on scroll
useGSAP(() => {
  if (prefersReducedMotion) return;

  gsap.utils.toArray<HTMLElement>(".anim-up").forEach((el) => {
    gsap.from(el, {
      y: 40,
      opacity: 0,
      duration: 0.7,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  });
}, []);
```

---

### Animation #6 — Card Grid Stagger

```typescript
useGSAP(() => {
  if (prefersReducedMotion) return;

  gsap.utils.toArray<HTMLElement>(".card-grid").forEach((grid) => {
    const cards = grid.querySelectorAll(".card");
    gsap.from(cards, {
      y: 50,
      opacity: 0,
      scale: 0.97,
      stagger: 0.12,
      duration: 0.65,
      ease: "power2.out",
      scrollTrigger: { trigger: grid, start: "top 80%" },
    });
  });
}, []);
```

---

### Animation #7 — Alternating Section Slide-In

```typescript
// For left-text/right-visual sections
useGSAP(() => {
  if (prefersReducedMotion) return;

  sections.forEach(({ textEl, visualEl, dir }) => {
    const xText = dir === "left" ? -60 : 60;
    const xVisual = dir === "left" ? 60 : -60;

    gsap.from(textEl, {
      x: xText, opacity: 0, duration: 0.8, ease: "power2.out",
      scrollTrigger: { trigger: textEl, start: "top 75%" },
    });
    gsap.from(visualEl, {
      x: xVisual, opacity: 0, duration: 0.8, ease: "power2.out", delay: 0.15,
      scrollTrigger: { trigger: visualEl, start: "top 75%" },
    });
  });
}, []);
```

---

### Animation #8 — Payroll Flow Line Draw

```typescript
// SVG dashed line between flow steps
useGSAP(() => {
  if (prefersReducedMotion) return;

  const lines = document.querySelectorAll<SVGPathElement>(".flow-connector");
  lines.forEach((line) => {
    const length = line.getTotalLength();
    gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
    gsap.to(line, {
      strokeDashoffset: 0,
      duration: 1.5,
      ease: "power2.inOut",
      scrollTrigger: { trigger: ".flow-diagram", start: "top 75%" },
    });
  });
}, []);
```

---

### Animation #9 — Pricing Cards

```typescript
useGSAP(() => {
  if (prefersReducedMotion) return;

  const cards = document.querySelectorAll(".pricing-card");
  gsap.from(cards, {
    y: 40,
    opacity: 0,
    stagger: 0.15,
    duration: 0.65,
    ease: "power2.out",
    scrollTrigger: { trigger: ".pricing-grid", start: "top 75%" },
  });

  // Featured card extra emphasis
  const featured = document.querySelector(".pricing-card-featured");
  if (featured) {
    gsap.from(featured, {
      scale: 0.96,
      duration: 0.8,
      ease: "back.out(1.5)",
      scrollTrigger: { trigger: ".pricing-grid", start: "top 75%" },
    });
  }
}, []);
```

---

### Animation #10 — FAQ Accordion

```typescript
// Called on accordion item toggle (not ScrollTrigger — user-triggered)
const toggleAccordion = (index: number) => {
  const content = contentRefs[index].current;
  const isOpen = openIndex === index;

  if (isOpen) {
    gsap.to(content, { height: 0, opacity: 0, duration: 0.3, ease: "power2.in" });
    setOpenIndex(null);
  } else {
    if (openIndex !== null) {
      gsap.to(contentRefs[openIndex].current, { height: 0, opacity: 0, duration: 0.25, ease: "power2.in" });
    }
    gsap.set(content, { height: "auto" });
    const naturalHeight = content.scrollHeight;
    gsap.from(content, { height: 0, opacity: 0, duration: 0.4, ease: "power2.out" });
    setOpenIndex(index);
  }
};
```

---

### Animation #11 — Mobile Menu

```typescript
// Open
const openMenu = () => {
  const tl = gsap.timeline();
  tl.to(menuOverlayRef.current, { x: "0%", duration: 0.4, ease: "power3.inOut" })
    .from(navLinksRef.current.children, { x: 30, opacity: 0, stagger: 0.07, duration: 0.4 }, "-=0.2");
  tl.to(bar1Ref.current, { rotation: 45, y: 8, duration: 0.3 }, 0);
  tl.to(bar2Ref.current, { opacity: 0, duration: 0.2 }, 0);
  tl.to(bar3Ref.current, { rotation: -45, y: -8, duration: 0.3 }, 0);
};

// Close
const closeMenu = () => {
  gsap.to(menuOverlayRef.current, { x: "100%", duration: 0.35, ease: "power3.inOut" });
  gsap.to([bar1Ref.current, bar2Ref.current, bar3Ref.current], { rotation: 0, y: 0, opacity: 1, duration: 0.3 });
};
```

---

### Animation #12 — Hero Background Orb (continuous)

```typescript
useGSAP(() => {
  gsap.to(orbRef.current, {
    x: "+=20",
    y: "+=15",
    duration: 25,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  gsap.to(orbRef.current, {
    rotation: 360,
    duration: 60,
    repeat: -1,
    ease: "none",
  });
}, []);
```

---

### Animation #13 — Footer Columns

```typescript
useGSAP(() => {
  if (prefersReducedMotion) return;

  const cols = document.querySelectorAll(".footer-col");
  gsap.from(cols, {
    y: 30,
    opacity: 0,
    stagger: 0.1,
    duration: 0.6,
    ease: "power2.out",
    scrollTrigger: { trigger: "footer", start: "top 90%" },
  });
}, []);
```

---

## 8. SEO Configuration

### Per-Page Metadata (Next.js App Router)

```typescript
// app/page.tsx (Home)
export const metadata: Metadata = {
  title: "nWorks — Workforce Management Software for Shift-Based Businesses",
  description: "nWorks helps security, cleaning, and labour-hire businesses manage shifts, staff, forms, audits, and payroll from one platform. Reduce paperwork. Improve compliance.",
  keywords: ["workforce management software", "shift scheduling software", "security workforce management", "cleaning staff scheduling", "labour hire software", "Australian workforce software", "mobile workforce app"],
};

// /features
title: "Workforce Management Features — Scheduling, Forms, Payroll | nWorks"
description: "Explore nWorks features: shift scheduling, mobile check-in, digital forms, patrol tracking, payroll workflows, and offline mobile capability — all in one connected platform."

// /industries
title: "Workforce Software for Security, Cleaning & Labour Hire | nWorks"
description: "nWorks is purpose-built for security, cleaning, and labour hire businesses. Manage shifts, compliance, and payroll for distributed field teams."

// /industries/security
title: "Security Guard Workforce Management Software | nWorks"
description: "Manage security guards, patrols, and compliance from one platform. nWorks streamlines guard scheduling, checkpoint tracking, and incident reporting."

// /industries/cleaning
title: "Cleaning Company Workforce Software — Audits & Scheduling | nWorks"
description: "Scheduling, quality audits, payroll prep, and attendance tracking for cleaning companies. nWorks replaces paper with connected digital workflows."

// /industries/labour-hire
title: "Labour Hire Workforce Management Software | nWorks"
description: "Manage staff placements, attendance, timesheets, and payroll for labour hire businesses. Full workforce visibility across every client site."

// /mobile-workforce
title: "Mobile Workforce App — Offline Capable | nWorks"
description: "nWorks mobile app lets field teams check in, complete forms, and record patrols — even without signal. GPS-verified, automatic sync."

// /payroll-compliance
title: "Payroll & Compliance Workflows | nWorks"
description: "Connect field operations directly to payroll preparation. Timesheets, audit trails, and one-click payroll export — all in one system."

// /about
title: "About nWorks — Built by On5 | Australian Workforce Software"
description: "nWorks is built by On5, a Melbourne-based Australian software company. Learn about our team and commitment to secure, scalable operational software."

// /pricing
title: "Pricing Plans | nWorks Workforce Software"
description: "Simple, transparent pricing for nWorks. No hidden fees, no long-term contracts. Choose the plan that fits your team."

// /contact
title: "Book a Demo | Contact nWorks"
description: "Contact the nWorks team to book a demo. Email hello@nworks.online or call 1300 702 830. Australian-based support team."
```

### JSON-LD Schema (in root layout.tsx)

```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "nWorks",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web, iOS, Android",
  "description": "Workforce management software for shift-based businesses.",
  "url": "https://nworks.online",
  "publisher": {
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
      "contactType": "sales"
    }
  }
}
```

---

## 9. File Structure

```
/
├── app/
│   ├── layout.tsx                        ← root: fonts, navbar, footer, JSON-LD
│   ├── page.tsx                          ← Home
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
│   ├── privacy-policy/page.tsx
│   └── terms-of-service/page.tsx
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx                      ← reusable page hero (eyebrow, H1, lead, CTA, orb)
│   │   ├── StatsBar.tsx
│   │   ├── FeatureGrid.tsx               ← 2×2 or 3×2 icon+title+body card grid
│   │   ├── AlternatingSection.tsx        ← text/visual alternating layout
│   │   ├── IndustriesSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── OfflineBanner.tsx             ← full-bleed gradient banner
│   │   ├── FinalCta.tsx                  ← reused on every page bottom
│   │   ├── FaqAccordion.tsx
│   │   └── FlowDiagram.tsx               ← payroll flow with SVG line draw
│   └── ui/
│       ├── Button.tsx                    ← primary/ghost/link variants
│       ├── Card.tsx                      ← standard content card
│       ├── Badge.tsx                     ← eyebrow pill / tag pill
│       ├── GradientText.tsx              ← wraps children in gradient text class
│       └── SectionHeader.tsx             ← eyebrow + H2 + lead, centered or left
│
├── lib/
│   ├── gsap.ts                           ← plugin registration
│   └── utils.ts                          ← cn() helper (clsx + tailwind-merge)
│
├── public/
│   ├── logo.svg                          ← full color nWorks "n." mark
│   ├── logo-white.svg                    ← all-white version for dark backgrounds
│   └── favicon.ico
│
└── styles/
    └── globals.css                        ← Tailwind v4 @theme, .gradient-text, base resets
```

---

## 10. Critical Implementation Rules

1. **GSAP SSR Safety:** Never access `window` or `document` outside `useGSAP` or `useEffect`. Always check `typeof window !== "undefined"` before registering plugins at module level.

2. **SplitText revert:** Always call `split.revert()` in the cleanup function returned from `useGSAP` to avoid DOM leaks.

3. **useGSAP only:** Never put GSAP in `useEffect`. It causes hydration issues in Next.js. Always use `useGSAP` from `@gsap/react`.

4. **No external images:** The entire site uses CSS only for visuals. No `<img>` tags with external URLs. All "device mockups" and "dashboard visuals" are CSS + inline SVGs.

5. **Gradient text fallback:** In `globals.css`, add `@supports not (background-clip: text)` fallback to brand-navy plain color.

6. **Form handler:** In `app/api/contact/route.ts`, create a POST handler that validates with Zod and returns `{ success: true }`. Actual email sending is out of scope — just log to console.

7. **Fonts:** Load Plus Jakarta Sans (weights: 600,700,800) and Inter (weights: 400,500,600) via `next/font/google` in `layout.tsx`. Apply as CSS variables and add to Tailwind's font-family config.

8. **Accessibility:**
   - All `<img>` and SVG icons: `aria-hidden="true"` if decorative
   - All interactive icons with no visible text: `aria-label` on the button
   - Form fields: `<label htmlFor>` pointing to `id` on each input
   - Focus styles: `focus:ring-2 focus:ring-brand-teal/30 focus:outline-none` on all interactive elements
   - Skip link in `layout.tsx`: `<a href="#main-content" className="sr-only focus:not-sr-only">Skip to content</a>`

9. **Gradient border trick (for featured pricing card and phone mockup):**
   ```css
   .gradient-border {
     background-image: linear-gradient(white, white), var(--brand-gradient);
     background-origin: border-box;
     background-clip: padding-box, border-box;
     border: 2px solid transparent;
   }
   ```

10. **ScrollTrigger cleanup:** In components with ScrollTrigger, always include `return () => ScrollTrigger.getAll().forEach(t => t.kill())` in the `useGSAP` cleanup to prevent stacking triggers on re-render.

---

## 11. Contact Information (use exactly as written)

```
Email:    hello@nworks.online
Phone:    1300 702 830
Company:  On5 Solutions
Location: Melbourne, VIC, Australia
Built by: On5 (on5.com.au)
```

---

*End of Master Build Prompt — everything needed to build the nWorks website is contained in this document.*
