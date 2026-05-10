# nWorks — Website Structure
### 9 pages · Workforce Management SaaS · Australian Market

---

## GLOBAL ELEMENTS

---

### NAVBAR (persistent, all pages)

- **Position**: fixed top, full viewport width
- **Layout**: horizontal flex row — Logo | Nav Links (center) | CTA Button (right)
- **Scroll behavior**: two states — transparent (top of page) / filled background (on scroll)
- **Logo**: wordmark, left-aligned

**Nav links (5 items)**:
1. Platform → has dropdown
2. Industries → has dropdown
3. Pricing → page link
4. About → page link
5. Contact → page link

**Platform Dropdown** (opens on hover/click):
- 2-column layout
- Left col: 6 rows, each row = icon + link name + short descriptor
  - Shift Scheduling
  - Mobile Check-In
  - Digital Forms
  - Patrol Tracking
  - Payroll Prep
  - Offline Mode
- Right col: single promo card with headline, short text, CTA button

**Industries Dropdown** (opens on hover/click):
- 3 stacked tiles, each = icon + label + short descriptor
  - Security Companies
  - Cleaning Businesses
  - Labour Hire Firms

**CTA Button**: "Book a Demo" — far right

**Mobile** (≤768px):
- Hamburger icon top-right
- On open: fullscreen overlay, vertical link list, full-width CTA button at bottom

---

### FOOTER (all pages)

- **Background**: dark
- **Layout**: 4-column grid (desktop) / stacked (mobile)
- **Col 1**: Logo + tagline + 3 compliance badge pills + social icons
- **Col 2**: "Platform" heading + 6 page links
- **Col 3**: "Industries" heading + 3 links / "Company" heading + 4 links
- **Col 4**: "Get in Touch" heading + email + phone + location + mini CTA card
- **Bottom bar**: copyright text (left) + legal page links (right)

---

### SHARED COMPONENT — Final CTA Box

Used at the bottom of most pages.

- **Layout**: centered box, contained width (~800px)
- **Contents**: headline + body text + 2 CTA buttons side by side + fine-print contact line below buttons

---

## PAGE 1 — HOME `/index.html`

---

### Section 1 — Hero

- **Layout**: 2-column grid, desktop only (text left / visual right) — stacked on mobile
- **Min-height**: full viewport height
- **Background**: dark

**Left column (text)**:
- Eyebrow label (small badge with pulsing dot)
- H1 headline (2 lines)
- Subheadline paragraph
- 2 CTA buttons side by side (primary + ghost)
- Trust strip: 4 items in a row, each = checkmark icon + short label

**Right column (product UI mockup — CSS only, no images)**:
- Main card: header label, 3 rows (dot + name + time + status badge), progress bar at bottom
- Floating stat card 1: icon + large number + label (positioned bottom-left, offset)
- Floating stat card 2: icon + large number + label (positioned top-left, offset)
- Floating notification card: icon + 2 lines of text (positioned bottom-right)

**Scroll indicator**: centered bottom — small label + arrow icon

---

### Section 2 — Trust Strip

- **Layout**: full-width dark strip
- **Contents**: label text (left) + 3 industry pills (right, flex row)
- **Below section**: gradient fade div (dark → white)

---

### Section 3 — The Problem

- **Layout**: single-column container
- **Background**: light

**Header block** (left-aligned):
- Eyebrow label
- H2 headline
- Lead paragraph

**3-column card grid** (stacked on mobile):
- Each card: icon + title + body paragraph + text link at bottom
- 3 cards: missed check-ins / penalty rate errors / lost paper forms

---

### Section 4 — Bento Grid Features

- **Layout**: custom 12-column bento grid
- **Background**: surface

**Header block** (centered):
- Eyebrow + H2 + lead paragraph

**Grid cells (7 total)**:

| Cell | Width | Contents |
|------|-------|----------|
| A — Shift Scheduling | Tall left, 2 rows | Icon + title + body + tag pills + mini calendar grid (CSS) |
| B — GPS Check-In | Medium, 1 row, dark bg | Icon + title + body + pulsing dot visual |
| C — Works Offline | Small, 1 row, accent bg | Icon + title + short body |
| D — Digital Forms | Wide, 1 row, 2 internal cols | Text side + 3 stacked form card wireframes |
| E — Patrol Tracking | Medium, 1 row | Icon + title + body |
| F — Payroll Preparation | Medium, 1 row | Icon + title + body + 4 integration name pills |
| G — Stats | Tall, 2 rows, dark bg | 3 stacked stats: number + label, separated by divider lines |

---

### Section 5 — Australian Compliance

- **Layout**: 2-column (55/45), desktop — stacked mobile
- **Background**: light

**Left column**:
- Eyebrow + H2 + body paragraph
- 4 stacked feature rows: icon + title + short body
- Text link at bottom

**Right column**:
- Large card with:
  - Eyebrow label
  - 6 compliance rows, each: label (left) + status text (right)
  - Footer note at bottom

---

### Section 6 — Industries Overview

- **Layout**: 3-column card grid, centered
- **Background**: surface

**Header block** (centered):
- Eyebrow + H2 + lead paragraph

**3 cards** (stacked mobile):
- Each card:
  - Top accent bar (full-width, flush to card top)
  - Icon + title + body paragraph
  - 6-item bullet list
  - 2–3 tag pills
  - Text link footer

---

### Section 7 — Integrations Bar

- **Layout**: centered container
- **Background**: light
- **Contents**: H3 + body paragraph (centered) + 6 integration cards in a flex row
- Each integration card: platform name as wordmark text only

---

### Section 8 — Testimonials

- **Layout**: 3-column card grid
- **Background**: surface

**Header block** (centered):
- Eyebrow + H2

**3 testimonial cards**:
- Each card: industry tag pill + star rating + large quote mark (decorative) + quote text + author name + company + outcome pill at bottom

---

### Section 9 — Gradient CTA Banner

- **Layout**: full viewport width, centered content (contained max-width)
- **Background**: gradient (accent)
- **Contents**: H2 + body paragraph + 2 CTA buttons + fine print line below

---

### Section 10 — Final CTA Box

*See shared component above.*

---

## PAGE 2 — FEATURES `/features.html`

---

### Section 1 — Hero

- **Layout**: centered, single column
- **Background**: dark
- **Contents**: eyebrow + H1 + lead paragraph + 1 CTA button

---

### Sections 2–7 — Alternating Feature Sections (6 total)

Each section alternates orientation: text-left/visual-right → text-right/visual-left.

**Odd sections (text left / visual right)**:
- **Layout**: 2-column (55/45), desktop — stacked mobile
- **Background**: light

**Even sections (text right / visual left)**:
- **Layout**: 2-column (45/55), desktop — stacked mobile
- **Background**: surface

**Text column contents** (same pattern for all 6):
- Eyebrow label
- H3 headline
- Body paragraph
- Callout box (icon + short text, left-border accent)
- 5-item bullet list
- Text link

**Visual column contents** (different per feature, CSS only):

| # | Feature | Visual Type |
|---|---------|-------------|
| 1 | Shift Scheduling | Calendar/roster grid — labeled columns × rows of colored blocks |
| 2 | GPS Check-In | Phone outline with pulsing dot + location label + timestamp |
| 3 | Digital Forms | 3 stacked form card wireframes (grey bars as fields) |
| 4 | Patrol Tracking | Abstract floor plan grid — dots connected by path line, numbered checkpoints |
| 5 | Payroll Preparation | Summary card with 3 bar chart bars + export status badge |
| 6 | Offline Mode | Status card — large icon + "Offline Active" + queued records progress bar + 3 status items |

---

### Section 8 — Final CTA Box

*See shared component.*

---

## PAGE 3 — INDUSTRIES `/industries.html`

---

### Section 1 — Hero

- **Layout**: centered, single column
- **Background**: dark
- **Contents**: eyebrow + H1 + lead paragraph + 3-tab navigation (Security / Cleaning / Labour Hire)
- Tabs are anchor links to sections below

---

### Section 2 — Security Panel

- **Layout**: 2-column (55/45), desktop — stacked mobile
- **Background**: light
- **Anchor**: `#security`

**Left column (text)**:
- Eyebrow + H2 + body paragraph
- 6 stacked feature rows: icon + title + short body
- Compliance callout box (left-border accent)
- CTA button

**Right column (accent card)**:
- Dark or surface card
- H4 + 3 stats (number + label) + testimonial quote snippet

---

### Section 3 — Cleaning Panel

- **Layout**: 2-column (45/55), columns flipped from Section 2
- **Background**: surface
- **Anchor**: `#cleaning`

**Left column (accent card)**: same card pattern as Section 2 right column

**Right column (text)**: same text pattern as Section 2 left column

---

### Section 4 — Labour Hire Panel

- **Layout**: 2-column (55/45), same orientation as Section 2
- **Background**: light
- **Anchor**: `#labour-hire`

Same structure as Section 2.

---

### Section 5 — Final CTA Box

*See shared component.*

---

## PAGE 4 — PLATFORM `/platform.html`

Covers: Mobile Workforce + Payroll & Compliance

---

### Section 1 — Hero

- **Layout**: centered, single column
- **Background**: dark
- **Contents**: eyebrow + H1 + lead paragraph + 2 CTA buttons

---

### Section 2 — Mobile App Deep-Dive

- **Layout**: 2-column — phone mockup (left) / feature list (right)
- **Background**: light

**Header block** (centered, above 2-col):
- Eyebrow + H2 + lead paragraph

**Left column**:
- CSS phone mockup (no image):
  - Outer shell with border radius
  - Status bar (time + app name)
  - Active shift card
  - Check-in status line
  - 3 action buttons (stacked)
  - Offline status bar at bottom

**Right column**:
- 6 feature rows in 2-column sub-grid: icon + title + short body

---

### Section 3 — Offline Highlight Banner

- **Layout**: full-width, centered content
- **Background**: dark gradient
- **Contents**: large icon (centered) + H2 + body paragraph + 3 stats in a row (number + label)

---

### Section 4 — Payroll & Compliance Deep-Dive

- **Layout**: single column, centered — surface background

**Header block** (centered):
- Eyebrow + H2 + lead paragraph

**Flow diagram** (horizontal desktop / vertical mobile):
- 5 steps in sequence, connected by arrows
- Each step: icon box + label + descriptor

**Feature cards** (2-column grid, desktop):
- 6 cards, each: icon + title + body paragraph

---

### Section 5 — Final CTA Box

*See shared component.*

---

## PAGE 5 — SECURITY & TRUST `/security-trust.html`

---

### Section 1 — Hero

- **Layout**: centered, single column
- **Background**: dark
- **Contents**: eyebrow + H1 + lead paragraph

---

### Section 2 — Trust Pillars

- **Layout**: 2×2 card grid (desktop) / stacked (mobile)
- **Background**: light

**Header** (centered): H2

**4 cards**, each:
- Large icon
- H4
- Body paragraph

---

### Section 3 — Engineering Depth

- **Layout**: 2-column (60/40)
- **Background**: surface

**Left column**:
- Eyebrow + H3 + body paragraph
- 3-item bullet list
- Blockquote (left-border accent)

**Right column**:
- 2×2 grid of stat cards, each: large number/text + label

---

### Section 4 — Compliance Table

- **Layout**: centered container (narrow, ~720px)
- **Background**: light
- **Contents**: H3 + table/list of 6 rows (label + status text)

---

### Section 5 — Final CTA Box

*See shared component.*

---

## PAGE 6 — ABOUT `/about.html`

---

### Section 1 — Hero

- **Layout**: centered, single column
- **Background**: dark
- **Contents**: eyebrow + H1 + lead paragraph

---

### Section 2 — Story & Mission

- **Layout**: 2-column (55/45)
- **Background**: light

**Left column**:
- Eyebrow + H3 + 2 body paragraphs
- 4-item checklist (checkmark icon + text)

**Right column**:
- 2×2 grid of stat cards, each: large number + label

---

### Section 3 — Mission Quote

- **Layout**: full-width, centered content (contained width)
- **Background**: gradient accent
- **Contents**: decorative large quote mark + pull quote text + attribution line

---

### Section 4 — Values

- **Layout**: 3-column card grid (desktop) / stacked (mobile)
- **Background**: surface

**Header** (centered): H3

**3 cards**, each: icon + title + body paragraph

---

### Section 5 — Contact Teaser

- **Layout**: centered, narrow container (~700px)
- **Background**: light
- **Contents**: H3 + body paragraph + 2 CTAs (button + text link)

---

## PAGE 7 — PRICING `/pricing.html`

---

### Section 1 — Hero

- **Layout**: centered, single column
- **Background**: dark
- **Contents**: eyebrow + H1 + lead paragraph

---

### Section 2 — Pricing Cards

- **Layout**: 3-column card grid (desktop) / stacked (mobile)
- **Background**: light
- Max-width ~1100px, centered

**3 cards**:

**Card 1 — Starter**:
- Plan name label
- Price (large) + billing sub-text
- "Best for" descriptor
- Divider
- 10-item feature list (checkmarks + crosses)
- CTA button

**Card 2 — Professional** (highlighted/featured):
- "Most Popular" badge
- Same structure as Card 1
- Visually elevated (border treatment, tint)
- CTA button (larger/primary)

**Card 3 — Enterprise**:
- "Custom pricing" instead of price
- Same structure as Card 1
- CTA button (secondary)

**Below cards**: single line of trust assurances

---

### Section 3 — FAQ Accordion

- **Layout**: centered, contained width (~900px)
- **Background**: surface

**Header** (centered): H3

**5 accordion items**, each:
- Question text (always visible)
- Answer text (hidden, expands on click)
- Toggle icon (rotates on open)

---

### Section 4 — Final CTA Box

*See shared component.*

---

## PAGE 8 — CONTACT `/contact.html`

---

### Section 1 — Hero (shorter)

- **Layout**: centered, single column
- **Background**: dark
- **Contents**: eyebrow + H1 + lead paragraph
- Shorter min-height than other page heroes

---

### Section 2 — Contact Layout

- **Layout**: 2-column (40/60) — stacked mobile
- **Background**: light

**Left column — Info card**:
- Card (surface bg, bordered):
  - H4 "Our details"
  - 3 contact rows: icon + label (email / phone / location)
  - Support hours block: heading + 3 time lines
  - Response promise box (left-border accent)
  - Social icon links row

**Right column — Booking form**:
- Card (white, bordered):
  - Form title + sub text
  - Field rows:
    - Row 1 (2-col): First Name | Last Name
    - Row 2 (full): Email
    - Row 3 (full): Company name
    - Row 4 (full): Industry (select dropdown)
    - Row 5 (full): Team size (select dropdown)
    - Row 6 (full): Message (textarea)
  - Full-width submit button
  - 3 trust micro-labels below button

---

### Section 3 — Trust Signals

- **Layout**: 3-column strip, centered
- **Background**: surface
- **3 items**, each: icon + title + short body

---

## PAGE 9 — LEGAL `/legal.html`

---

### Section 1 — Header

- **Layout**: centered, single column
- **Background**: dark
- **Contents**: H2 + sub text + 2-tab navigation (Privacy Policy | Terms of Service)
- Shorter than other page heroes

---

### Section 2 — Legal Content

- **Layout**: single column, narrow container (~768px), centered
- **Background**: light

**Tab 1 — Privacy Policy**:
- Structured prose: "Last updated" line + numbered sections
- Sections: Overview, Information We Collect, How We Use, Data Storage, Third-Party, Security, Your Rights, Contact

**Tab 2 — Terms of Service**:
- Structured prose: "Last updated" line + numbered sections
- Sections: Acceptance, Description of Service, Account Responsibilities, Billing, Data Ownership, Acceptable Use, Limitation of Liability, Governing Law, Contact

---

## PAGE SUMMARY

| Page | File | Sections |
|------|------|---------|
| Home | `index.html` | 10 |
| Features | `features.html` | 8 |
| Industries | `industries.html` | 5 |
| Platform | `platform.html` | 5 |
| Security & Trust | `security-trust.html` | 5 |
| About | `about.html` | 5 |
| Pricing | `pricing.html` | 4 |
| Contact | `contact.html` | 3 |
| Legal | `legal.html` | 2 |
| **Total** | | **47 sections** |

---

## NOTES FOR STITCH

**Page relationships**: Each page is a separate HTML file. Navbar and Footer appear on all pages identically.

**Shared sections**: The "Final CTA Box" appears at the bottom of pages 1–8 (not Legal). It is the same component each time.

**CSS-only visuals**: All product UI mockups (phone, roster grid, patrol map, payroll chart, offline card) are built from HTML/CSS only — no images required.

**Content model**: All editable text fields (headings, body, CTA labels, stats) will be hydrated from `content.json` via JavaScript fetch. Each text node should have an `id` attribute.

**Responsive breakpoints**:
- Mobile-first
- 2-column layouts stack to single column below 768px
- 3-column grids stack to 1 column below 768px, 2 columns 768–1024px, 3 columns 1024px+
- Bento grid collapses to stacked cards on mobile
- Navbar collapses to hamburger below 768px

*End of structure document.*
