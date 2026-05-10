```markdown
# N Works: Combined Website Strategy & Content Architecture
**Project:** Merge of `nworks.online` (Production) & `nwork.framer.website` (Design Prototype)  
**Objective:** Establish a single, authoritative web presence that merges the service depth/SEO value of the production site with the visual polish/modern UX of the Framer prototype.  
**Format:** Strategic Content Document & Sitemap  

---

## 1. Executive Summary & Strategic Hypothesis

Based on the domain structure, we are dealing with a classic duality:
*   **`nworks.online`:** The "Workhorse." Likely contains the actual business logic, deep service descriptions, historical project data, contact forms, and SEO-critical text content. However, it may suffer from design debt, clutter, or a dated user experience.
*   **`nwork.framer.website`:** The "Showpiece." A design-team exploration built in Framer. It features modern glassmorphism, fluid animations, flawless typography, and high-end visual pacing. However, it likely lacks deep content, SEO structure, and functional backend integrations.

**The Strategy:** Do not simply "port" the Framer design over the old content. Instead, use the Framer site to dictate **visual rhythm, section pacing, and interaction patterns**, while using the `.online` site to dictate **information hierarchy, content depth, and conversion paths**. 

---

## 2. Global Brand & Content Guidelines

Before defining sections, align these foundational elements across both properties:

*   **Brand Name Convention:** Standardize to `N Works` (not NWorks, n.works, etc.). Consistency builds trust.
*   **Tone of Voice:** [Choose one: *Authoritative yet approachable* / *Lean & technical* / *Premium agency*]. Do not mix corporate jargon from the old site with casual startup-speak from the Framer prototype.
*   **Primary CTA:** Standardize to one action. (e.g., "Start a Project" or "Book a Discovery Call"). Do not use "Contact Us" on one page and "Let's Talk" on another.
*   **Color Coding for Services:** If the Framer site uses color-coded service icons (e.g., Blue for Dev, Purple for Design), carry this system through the entire production site for cognitive consistency.

---

## 3. Section-by-Section Content Architecture

Below is the exact structure, content requirements, and strategic rationale for every section of the combined site.

### 3.1. Navigation (Sticky, Glass-effect from Framer)
*Keep it ruthlessly minimal. The Framer site likely has fewer items; follow its lead.*
*   **Left:** Logo (N Works)
*   **Center/Right:** Services | Work | About | Contact
*   **Far Right:** CTA Button (e.g., "Get a Quote")
*   *Cut:* Any links to "Blog," "Careers," or "Resources" from the old site unless they are actively maintained. Move them to the footer.

### 3.2. Hero Section (Hybrid)
*Take the visual layout from Framer, inject the core value proposition from .online.*
*   **Eyebrow (Optional):** A micro-label (e.g., `Digital Studio` or `Available for Q3 Projects`).
*   **H1 Headline:** Maximum 8 words. Must state *what* you do and *for whom*. 
    *   *Bad (Old site):* "Welcome to N Works, we provide IT solutions, web design, and mobile app development..."
    *   *Good (Combined):* "We build digital products that scale."
*   **Subheadline (H2):** 1-2 sentences expanding on the H1, pulling exact phrasing from the .online "About" or "Home" page that best describes your unique value prop.
*   **Primary CTA:** High-contrast button.
*   **Secondary CTA:** Ghost button (e.g., "View Our Work").
*   **Visual:** The Framer site likely has an abstract 3D element or a sleek device mockup. Use this, but overlay a real screenshot from one of your top `.online` portfolio projects inside the mockup to ground the design in reality.

### 3.3. Trust Bar / Social Proof Strip
*The old site probably has a "Clients" section; the Framer site likely has a smooth marquee. Combine them.*
*   **Format:** Infinite scrolling logo marquee (Framer style).
*   **Content:** Do not use logos unless you have explicit permission. If unsure, use text-based client names or industry badges (e.g., "Trusted in Fintech," "Serving Healthcare").
*   **Fallback:** If logos aren't available, use 3 key stats in a grid (e.g., "120+ Projects," "8+ Years," "40+ Team Members").

### 3.4. Services Section (The Critical Merge)
*This is where sites usually conflict. The old site lists 12 specific things; the Framer site groups them into 4 pretty cards. **Follow the Framer grouping, use the old site's descriptions.***

**Recommended Structure (3-4 cards max):**
1.  **Design & Strategy:** Merge UI/UX, Branding, Research from old site into one card.
2.  **Web & Mobile Engineering:** Merge Frontend, Backend, iOS/Android from old site.
3.  **Cloud & AI:** Merge DevOps, Data, Machine Learning from old site.
4.  *(Optional)* **Growth & Marketing:** If the old site offers SEO/CRO.

**Card Content Structure:**
*   **Icon:** Color-coded from Framer style.
*   **Title:** Short (2-3 words).
*   **Body:** 1-2 sentences pulled directly from the detailed service pages of `.online`. Do not write new copy here; use the SEO-optimized text you already have.
*   **Tech Stack Tags:** Small pills at the bottom (e.g., `React`, `Figma`, `AWS`). *This adds technical credibility that Framer-only sites often lack.*

### 3.5. Portfolio / Case Studies
*Old site likely has a grid/dump. Framer site likely has 1-2 beautiful large images. Find the middle ground.*
*   **Format:** Bento grid or alternating large/small layout.
*   **Quantity:** 4-6 projects maximum. Curate aggressively. Do not include minor landing pages.
*   **Card Content:**
    *   High-res image or GIF (if available).
    *   Project Name.
    *   Category tag (e.g., `SaaS`, `Fintech`).
    *   One-sentence outcome (e.g., "Increased conversion by 340%"). *Pull this from the old site's case study text.*
*   **Detail Pages:** Link them to detailed case study pages on the backend. The homepage just sells the click.

### 3.6. Process / Methodology (If applicable)
*If the Framer site has a "How we work" section with nice step graphics, KEEP IT. Process sections are massive conversion drivers.*
*   **Format:** 3 to 4 horizontal steps (Discovery, Design, Develop, Deploy).
*   **Content:** Keep text incredibly brief (10-15 words per step). The Framer visuals will do the heavy lifting here. Do not paste the 500-word methodology essay from the old site.

### 3.7. About / Why Us Section
*Merge the team credibility of `.online` with the clean layout of the Framer site.*
*   **Layout:** Split screen. Image on left, text on right.
*   **Image:** Real team photo (from old site), cropped and filtered to match the Framer aesthetic (slightly desaturated, high contrast).
*   **Text:** 3-4 bullet points of *differentiators*, not features. (e.g., "Dedicated PM for every project," "Source code ownership," not "We use React").
*   **Capability Bars (Optional):** If the Framer site uses animated skill bars, populate them with the actual tech stack percentages from the old site.

### 3.8. Testimonials
*Only include these if the `.online` site has real, attributable quotes. If the Framer site uses fake/placeholder quotes, delete them immediately.*
*   **Format:** Carousel or grid.
*   **Content:** Quote, Name, Title, Company. Include a headshot if available.

### 3.9. Pricing / Engagement Models (High Conversion)
*Framer sites often skip this. Old sites often bury it. Bring it to the surface.*
*   **Format:** 3-column pricing cards (e.g., Project-Based, Dedicated Team, Retainer).
*   **Content:** Price ranges (if possible), bullet points of what's included, and a CTA.
*   *Note:* Mark the most profitable/popular model as "Most Popular" with a visual indicator.

### 3.10. FAQ Section (SEO Goldmine)
*Take the FAQs from the footer or dedicated page of `.online` and put them above the contact form.*
*   **Format:** Accordion.
*   **Content:** 5-7 questions addressing main objections (Pricing, Timeline, IP ownership, Tech stack flexibility). This serves dual purpose: conversion and SEO rich-snippets.

### 3.11. Contact Section
*   **Layout:** Clean form inside a glass-morphism card (from Framer).
*   **Fields:** Name, Email, Company, Budget Dropdown, Project Details (Textarea).
*   **Below Form:** Direct email address, office location (if applicable), and response-time expectation (e.g., "We respond within 24 hours").

### 3.12. Footer
*   **Layout:** 4-column grid.
*   **Col 1:** Logo, one-sentence tagline, social icons.
*   **Col 2:** Services (links to the main services section anchors).
*   **Col 3:** Company (About, Careers, Blog, Contact).
*   **Col 4:** Contact Info (Email, Phone, Address).
*   **Bottom Bar:** Copyright, Privacy Policy, Terms of Service.

---

## 4. Final Sitemap Visualization

```text
Home (/)
├── Hero (Value Prop + Dual CTAs)
├── Trust Bar (Logos / Key Stats)
├── Services (#services)
│   ├── Design & Strategy
│   ├── Web & Mobile Dev
│   └── Cloud & AI
├── Selected Work (#work)
│   └── [Links to individual case study pages /work/project-name]
├── Process (#process) 
│   ├── Discovery
│   ├── Design
│   ├── Develop
│   └── Launch
├── Why N Works (#about)
├── Testimonials (#testimonials)
├── Engagement Models (#pricing)
├── FAQ (#faq)
└── Contact (#contact)

Hidden / Secondary Pages (Inherit main layout, no heavy nav changes)
├── /work/project-1
├── /work/project-2
├── /privacy-policy
└── /terms-of-service
```

---

## 5. Actionable Next Steps & Migration Checklist

- [ ] **Content Audit:** Copy all raw text from `nworks.online` into a Google Doc.
- [ ] **Asset Extraction:** Export all fonts, hex codes, and animation timings from `nwork.framer.website`.
- [ ] **Content Editing:** Run the old site's text through Hemingway Editor. Cut adjectives. Shorten sentences. The Framer design demands brevity.
- [ ] **Image Audit:** Discard any low-res or stock photos from the old site. The new site requires high-quality, dark-mode optimized imagery.
- [ ] **Tech Stack Decision:** Decide if you are building this in Framer (for easy future design updates) or a traditional framework (Next.js/React) for better SEO and form handling. *Recommendation: Build in Framer if under 10 pages, use Next.js if you plan to scale content/blog heavily.*
- [ ] **301 Redirects:** When the new site goes live, map all old `.online` URLs to their new counterparts to preserve SEO equity.

---

*Document End. To populate the exact bracketed text, paste the raw copy from both sites into this framework.*
```
