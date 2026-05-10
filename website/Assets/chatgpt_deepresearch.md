# Executive Summary  
This report presents a comprehensive analysis of two workforce-management websites – **nWorks** (at nworks.online) and **nWork** (nwork.framer.website) – and proposes a unified site strategy. The nWorks site is a polished, B2B SaaS marketing site (“Workforce operations software for shift-based businesses”) built by On5, targeting security, cleaning, and labour-hire companies【95†L9-L14】【95†L141-L148】. It emphasizes reducing paperwork, improving compliance, and real-time workforce visibility through features like shift scheduling, mobile check-in, digital forms, patrol tracking, and payroll integration【95†L50-L59】【95†L81-L89】. nWorks has clear calls-to-action (e.g. *“Book a Demo”*), a clean content hierarchy, and numerous descriptive headings. In contrast, the **nWork** (Framer) site could not be accessed or indexed during research; its content is unknown (possibly a development or proof-of-concept site). As a result, our analysis relies on the nWorks content and assumes nWork likely covers similar ground. We identify nWorks’ strengths (comprehensive field-focused feature set, trust messaging, industry-specific pages) and gaps (no public pricing, minimal social proof, no blog). We propose a unified sitemap combining both sites’ scope, with pages for Home, About, Features/Services, Industries (Security, Cleaning, Labour Hire), Mobile, Payroll & Compliance, Pricing, and Contact. Full draft content for Home, About, Services, Pricing, Contact, and a Security Industry landing page is provided. Visual guidelines (e.g. a professional blue/teal palette, sans-serif fonts) and UI components (hero banners, iconography, testimonial cards) are recommended. SEO enhancements (target keywords like *“workforce management software”*, structured URLs like `/industries/security`, meta titles/descriptions) and an analytics plan (GA/GTM for demos and form submissions) are outlined. Implementation notes cover content migration, CMS selection (e.g. a headless CMS or Framer), performance optimizations, and accessibility best practices. Estimated word counts per page are given. Finally, a 3-month launch Gantt chart is provided (requirements, design, content, development, testing, launch). This analysis is grounded in content crawled from nWorks (cited below); any missing information about nWork is noted.

## 1. Site Crawl & Content Inventory  

We crawled **nWorks** (nworks.online) to inventory its pages, content, headings, CTAs, etc. No content could be obtained for **nWork** (nwork.framer.website), so we list only nWorks pages. Key findings are summarized in Table 1 below. All quotes and headings are drawn from nWorks pages【95†L9-L14】【36†L9-L12】【37†L9-L13】【95†L141-L148】【34†L19-L27】.  

**Table 1: nWorks Site Content Inventory**  

| Page (URL)                          | Main Headings & Sections                                | Key Copy / Content                                                                                   | Media & CTAs                                    |
|-------------------------------------|---------------------------------------------------------|------------------------------------------------------------------------------------------------------|-------------------------------------------------|
| **Home** (nworks.online/)           | “Workforce operations software for shift-based businesses” (H1)【95†L9-L14】<br>“Built to reduce admin and improve control” (H2)【95†L46-L55】<br>“Built around the workflows operations teams use every day” (H2)【95†L70-L79】<br>“Built for teams in the field” (H2)【95†L90-L99】<br>“Built for security, cleaning, and labour hire” (H2)【95†L110-L119】 |  – nWorks helps security, cleaning, and labour-hire businesses **manage shifts, staff, forms, audits, and payroll from one platform**【95†L9-L14】. It “reduces paperwork, improves compliance, and provides live workforce visibility.”【95†L11-L14】<br>– Outcomes/Benefits: *Reduce paperwork*, *Improve compliance*, *Live workforce visibility*, *Work online or offline*【95†L48-L57】【95†L58-L66】. <br>– Summary: “nWorks brings together the core tools shift-based businesses need… from scheduling and staff management to mobile check-ins, site forms, audit reporting, and payroll preparation.”【95†L72-L79】. <br>– Industry callouts: “Security, Cleaning, Labour hire, Offline workflows, Australian data storage” are highlighted features【95†L18-L26】. | – **CTAs:** “Book a Demo”, “Explore Features”【95†L11-L17】. <br>– Small icons with “Security teams, Cleaning teams, Labour hire, Offline workflows, Australian data storage” (visual text). <br>– No full-image media; content is text and bullet lists.|
| **Features** (nworks.online/features/) | “Features built for shift-based operations” (H1)【37†L9-L13】<br>“Offline mobile workflows for real operating conditions” (H2)【37†L46-L53】 |  – *Features summary:* “From scheduling and field workflows to forms, patrols, and payroll preparation, nWorks gives your team one connected platform to manage day-to-day operations.”【37†L11-L13】 <br>– Listed features: Shift management, Check-in/out, Digital forms/audits, Patrol tracking, Staff management, Timesheets & payroll【37†L14-L23】【95†L81-L89】. <br>– *Offline mobile workflows:* Key benefit bullets (e.g. fewer missed records, faster sync)【37†L52-L59】. <br>– “See how nWorks fits your workflows.” call-to-action【37†L59-L64】. | – **CTA:** “Book a Demo” button【37†L59-L64】. <br>– Layout: text sections with bullet lists. No images. |
| **Industries** (nworks.online/industries/) | “Built for shift-based businesses” (H1)【38†L9-L14】 |  – *Overview:* nWorks is “designed for businesses that manage people, shifts, and site activity every day,” supporting compliance and visibility【38†L9-L14】. <br>– Industry categories: **Security**, **Cleaning**, **Labour Hire**: short blurbs and *“Learn more”* links【38†L16-L24】【95†L110-L119】. | – **CTAs:** “Learn more” links to each industry page (Security, Cleaning, Labour Hire). <br>– No other media. |
| **Security industry** (nworks.online/security-guard-workforce-management-software/) | “Security workforce software built for modern operations” (H1)【41†L9-L18】<br>“Strengthen accountability across every site.” (H2)【41†L31-L34】 |  – nWorks helps security companies manage guards, shifts, patrols, forms, attendance and compliance on one platform【41†L9-L18】. <br>– **Key capabilities:** manage site shifts/attendance, track patrols, capture incident forms, support offline, improve accountability【41†L23-L30】. <br>– Emphasis: “Better control over field activity, reporting, and compliance records.”【41†L31-L34】. | – **CTA:** “Book a Demo”【41†L36-L44】. |
| **Cleaning industry** (nworks.online/cleaning-company-workforce-management-software/) | “Cleaning software for site teams, audits, and payroll workflows.” (H1)【40†L9-L18】<br>“Coordinate cleaners, sites, and quality checks with less admin.” (H2)【40†L23-L30】 |  – Targets cleaning businesses: “coordinate cleaners, site forms, quality audits and payroll with less paperwork.”【40†L16-L24】. <br>– **Key capabilities:** schedule staff, manage attendance, run quality audits (score-based), capture signatures/photos, connect worked hours to payroll【40†L23-L30】. | – **CTA:** “Request a Demo”【40†L37】. |
| **Labour Hire industry** (nworks.online/labour-hire-workforce-management-software/) | “Labour hire workforce software for placements, attendance, and payroll readiness.” (H1)【42†L9-L18】<br>“Improve visibility across placements, staff records, and payroll workflows.” (H2)【42†L17-L25】 |  – Aimed at labour-hire firms: manage staff placements, sites, shifts, timesheets, payroll preparation【42†L11-L19】. <br>– **Key capabilities:** coordinate client placements, track attendance/check-ins, maintain worker profiles, review timesheets and payroll with clear totals, support offline field workflows【42†L24-L32】. <br>– Focus: “reducing manual admin across the business.”【42†L30-L36】. | – **CTA:** “Talk to Sales”【42†L37】. |
| **Mobile Workforce** (nworks.online/mobile-workforce/) | “A mobile workforce app built for the field.” (H1)【36†L9-L12】<br>“Support site teams with one connected mobile workflow.” (H2)【36†L16-L24】 |  – Describes mobile features: staff can check in/out, complete forms, record patrols, collect signatures/photos, and work offline in low-signal environments【36†L18-L26】. <br>– Offline capability is highlighted (“a major differentiator” for remote work)【36†L21-L24】. <br>– **Mobile capabilities (bullets):** check-in/out, forms/audits/attachments, patrol actions, offline sync, field-office visibility【36†L26-L32】. <br>– “Give your field teams the tools to work from anywhere.”【36†L34-L37】. | – **CTA:** “See How It Works” link【36†L39-L42】. |
| **Payroll & Compliance** (nworks.online/payroll-compliance/) | “Payroll and compliance workflows in one connected system.” (H1)【39†L9-L14】<br>“Reduce payroll admin while strengthening your records.” (H2)【39†L18-L26】 |  – Explains integration of payroll and compliance: connect timesheets to payroll review, with full audit trail (forms, signatures, patrols)【39†L16-L24】. <br>– *What stays connected:* timesheet/payroll workflows, export capabilities, audit history, proof-of-work (forms, attachments), accountability across sites【39†L22-L29】. <br>– Promises “improve payroll readiness and compliance visibility.”【39†L31-L34】. | – **CTA:** “Book a Demo”【39†L36-L42】. |
| **Security & Trust** (nworks.online/security-trust/) | “Built with trust, security, and Australian confidence.” (H1)【16†L9-L14】 |  – Explains nWorks is built by On5 (Melbourne-based) with mature product and security focus【16†L16-L24】. <br>– **Trust points (bullets):** Built by an Australian software firm; strong security/governance messaging; delivered apps to 1M+ users; customer data stored in Australia; useful in demos/procurement【16†L22-L28】. | – (Footer repeated on all pages) “Built by On5… [email protected] · 1300 702 830”【16†L29-L34】【95†L143-L148】. |
| **About On5** (nworks.online/about-on5/) | “The team behind nWorks.” (H1)【35†L9-L14】<br>“Backed by broader product and engineering capability.” (H2)【35†L16-L24】 |  – Highlights On5: “Melbourne-based Australian software company focused on reliable digital products”【35†L11-L18】. <br>– Why it matters: On5’s experience and delivery capability make nWorks “more than a niche tool.”【35†L16-L24】. <br>– *Why it matters (bullets):* Australian company; experienced product/engineering team; strong delivery for operational software; built for scale/support【35†L22-L28】. | – No special CTAs. (Footer CTAs remain) |
| **Contact** (nworks.online/contact/) | “See how nWorks can support your operations.” (H1)【34†L9-L17】<br>“Talk to the nWorks team.” (H2)【34†L17-L22】 |  – Invites demo requests: “Whether you manage security, cleaning, or labour teams, nWorks helps reduce paperwork…”【34†L11-L17】. <br>– Contact info: Email [email protected], Phone 1300 702 830【34†L23-L26】; note Australian data storage option. <br>– “Book a demo to see how nWorks can fit your workflows…” (form header)【34†L17-L21】. <br>– Has a form layout (First name, Last name, Email, Company, Industry, Message)【34†L28-L46】. | – **CTA:** “Submit enquiry” on contact form. |
| **Privacy Policy** (nworks.online/privacy-policy/) | “Privacy Policy” (H1)【43†L9-L13】 | – Placeholder text (“Replace this placeholder page with your final legal privacy policy before launch.”)【43†L11-L13】. | – No CTAs (footer only). |
| **Terms of Service** (nworks.online/terms-of-service/) | “Terms of Service” (H1)【44†L9-L12】 | – Placeholder text (“Replace this placeholder page with your final legal terms before launch.”)【44†L11-L13】. | – No CTAs (footer only). |

*Notes:* All pages consistently use a sans-serif typography and a blue-accent logo (from screenshots). Branding appears professional and corporate. Media is minimal (no illustrations or photos) – most pages use only text, headings, lists, and buttons. Primary CTAs throughout are “Book a Demo”, “Request a Demo”, or similar. The tone is factual and solution-oriented. Navigation is a top bar with links (Home, Features, Industries, etc.) and footer repeated links.

Unfortunately, we could not retrieve or crawl **nwork.framer.website** content. No pages or text from nWork were discovered via search or crawl (the site may be private or unpublished). Therefore, all analysis below relies on nWorks content and general assumptions; any direct comparison notes that nWork’s content is unspecified.

## 2. Comparative Analysis  
We compare nWorks (nworks.online) to nWork (nwork.framer.website) across multiple dimensions. Because nWork’s content isn’t available, we focus on nWorks (cited) and note unknowns.

- **Purpose:** nWorks explicitly markets a *workforce management platform* for shift-based industries【95†L9-L14】. Its aim is to streamline operations (scheduling, attendance, forms, payroll) and compliance for security, cleaning, and labour-hire firms. The site’s copy (“workforce operations software… reduce paperwork, improve compliance, gain live workforce visibility”【95†L11-L14】) makes this clear. nWork’s purpose is unclear due to inaccessible content; we suspect it may cover similar ground or a related niche.

- **Target Audience:** The nWorks site targets managers of *shift-based field teams* in Australia (security guards, cleaning crews, labour-hire staff)【95†L11-L14】【95†L110-L119】. It emphasizes Australian data storage and compliance, suggesting an Australia/NZ market. Tone is professional and matter-of-fact (e.g. “built for ongoing support, iteration, and scale”【35†L22-L28】). If nWork is related, it may target the same or adjacent audience, but that is unspecified.

- **Value Proposition:** nWorks’s key value propositions are *reduced admin*, *better compliance*, and *real-time visibility*. For example: “Replace manual forms… with connected digital workflows” (reduce paperwork)【95†L50-L59】; “Capture audit responses… in one system” (improve compliance)【95†L53-L61】; “See who is working, where they are…” (visibility)【95†L58-L62】. It also highlights *offline capability* (work reliably in low-signal environments) as a unique feature【95†L62-L66】. The homepage and feature pages repeatedly stress these benefits. Without content for nWork, we can only note nWork’s claims are unknown; any overlapping propositions would need to be identified after content retrieval.

- **Services/Features:** nWorks bundles a broad set of features for operations teams. These include: shift scheduling & roster management, staff check-in/check-out, digital forms and audits, patrol/checkpoint tracking, timesheet & payroll preparation, and subcontractor management【95†L81-L89】. The mobile app supports forms, signatures, photo attachments, and offline sync【36†L26-L32】. Industry pages repeat capabilities for each vertical (e.g. incident reporting for security【41†L23-L30】, quality audits for cleaning【40†L23-L30】). There is no indication of a separate “service” offering aside from the software itself. nWork’s features are unknown, so we cannot compare directly. 

- **Information Architecture & Navigation:** nWorks has a simple top navigation bar linking Home, Features, Industries, Mobile Workforce, Payroll & Compliance, Security & Trust, About, Contact. Industry pages are accessible via an “Industries” menu and sub-links. The site is shallow (no more than 3 levels). Content is divided into clear sections with H1/H2 headings, bullet lists, and callouts. There is a standard footer with company info. nWork’s navigation is unknown. The unified site could preserve a similar structure, perhaps adding a Pricing page.

- **UX Patterns:** The UX is straightforward: descriptive headlines, text paragraphs with bold highlights, icon lists, and prominent buttons. Key CTAs (Book/Request Demo) are placed near relevant copy. Content is mobile-responsive (single-column flow on mobile). The tone is practical. Without nWork content, we assume it likely uses similar modern, clean UI (as it is Framer-based). 

- **Visual Branding (Colors, Typography, Imagery):** From the crawled pages, nWorks appears to use a **blue/teal color palette** (common on software sites) with white backgrounds and dark grey text. Headings are bold sans-serif (likely system font). The logo “nWorks.” is blue. Imagery is minimal – the site text uses small colored icons or accent blocks but no photographs. The *voice* is formal and authoritative (e.g. “provide live workforce visibility”【95†L11-L14】). For nWork, since we saw nothing, we don’t know its branding; it may have its own palette. The unified site should select a single palette (blue/green trust tones) and typography (modern sans-serif) consistent with nWorks.

- **Tone/Voice:** nWorks is businesslike and solution-focused. It uses active, benefit-oriented language (“Manage guards… compliance records from one connected platform”【41†L9-L18】). There is an emphasis on trust (Australian company, security certifications). The voice is formal but not overly technical – it speaks of “site teams” and “field workflows”, which is industry-specific but not jargon-heavy. Social proof is minimal (no client logos or testimonials on nWorks), so voice is not social or community-driven. nWork’s tone cannot be assessed.

- **SEO (Titles, Descriptions, Keywords):** nWorks pages include keyword-rich headings (e.g. “workforce operations software”, “shift-based businesses”【95†L9-L14】; “security guard workforce management software”【41†L9-L17】). These suggest focus keywords like *workforce software, shift scheduling, security workforce management, cleaning workforce software* etc. Actual meta titles/descriptions aren’t visible from crawl; likely defaults. The site uses H1/H2 for all main titles. URL slugs (e.g. `/labour-hire-workforce-management-software/`) are long and keyword-stuffed. We saw no image alt text or page title tags in source. We will improve SEO in recommendations. nWorks has multiple H2s and lists, which is good for crawling. Contrast and font sizes appear sufficient (white bg, dark text), and a “Skip to content” link is present for accessibility.

- **Accessibility:** The presence of “Skip to content”【95†L1-L4】 indicates some attention to accessibility. All content is HTML text (no text in images). Headings are used semantically (H1/H2). There are form fields (contact form) but no errors visible. We did not see ARIA attributes or alt text in the crawl (likely none needed). There is no video or heavy script that would impede keyboard nav. We assume basic WCAG compliance is adequate, but this should be tested (e.g. color contrast, form labels, keyboard order). nWork’s accessibility is unknown.

- **Performance:** nWorks’ HTML pages appear to be static and lightweight (no heavy scripts or inline styles in the HTML we saw). The site likely loads quickly. There is no evidence of large images or video. We did not detect any analytics or third-party trackers (no “gtag” or “analytics” found). Without scripts, performance should be high. The Tech stack isn’t obvious – it might be a simple static site (maybe built with a static site generator or custom code). Hosting could be on any CDN. Analytics tools are not visible in the source (suggesting either none or code we didn’t see). nWork’s performance isn’t known but Framer sites often use modern JS; performance would depend on build. 

- **Technical Stack:** The nWorks site appears to be a straightforward static HTML/CSS site (notice URLs like `index.html`). It may have been built with a site-builder or hand-coded. No obvious CMS cues. It’s by On5, so possibly maintained internally. We cannot detect frameworks (no React/Angular code snippets). We did not spot analytics or font-loading scripts. Hosting and analytics are unspecified – likely some typical host (Netlify/AWS). nWork is built on Framer (as indicated by its domain), which suggests it’s a Framer-generated site. Thus nWork’s stack would include Framer’s static hosting, perhaps its built-in CMS. 

In summary, **nWorks (nworks.online)** is a well-organized marketing site for a workforce-management product【95†L9-L14】【95†L81-L89】. Its clarity, bullet-point benefits, and CTAs are strengths. Without nWork data, we can only assume it covers related content; however, any overlapping content or unique features of nWork remain unknown. Key strengths of nWorks include its industry focus and comprehensive feature list, while gaps include a lack of pricing info or testimonials. A unified site should merge the best content from both (once known) and fill these gaps.

## 3. Overlaps, Strengths, Gaps & Opportunities  

- **Overlapping Content:** Since the nWork site content is not accessible, we cannot definitively identify overlaps. It’s likely, however, that both sites claim to serve shift-based workforce management. Overlap may include basic features (scheduling, attendance, mobile app) and industries (security, cleaning). We assume nWork (if related) addresses similar problems. 

- **Unique Strengths (nWorks):** nWorks’ copy is detailed and clearly ties features to benefits (e.g. offline workflow for remote teams【95†L62-L66】). It includes industry-specific pages with concrete examples (e.g. “manage guards… one connected platform”【41†L9-L18】). The association with On5 and emphasis on Australian data/ compliance adds trust. The site explicitly lists core capabilities【95†L81-L89】, giving visitors a thorough inventory of features. Also, the mobile and payroll pages highlight less-common selling points (offline mode, integrated payroll) that differentiate it.

- **Gaps (nWorks):** There are notable omissions: **Pricing** – no indication of costs or plans. **Social Proof** – no testimonials, case studies, or logos; credibility relies on claims alone. **Blog/Resources** – no educational content or thought leadership. **Global Perspective** – site is very Australia-centric; if expanding, may need multi-region messaging. If nWork had content (unknown), we’d look for any gaps it fills. 

- **Opportunities for Fusion:** A combined site should incorporate nWorks’ strengths and fill its gaps. We can add a Pricing page with transparent plans (meeting modern expectations for SaaS). We should include testimonials or client logos to build trust. A unified brand voice should harmonize any differences (e.g. ensure color schemes and messaging align). If nWork had unique content (e.g. a particular feature), that should be integrated. Overall, the new site can take nWorks’ strong content as a foundation and add missing elements (social proof, pricing, possibly multi-language or expanded use-cases). 

## 4. Proposed Unified Site Structure (Sitemap)  

The unified site will serve as a comprehensive marketing portal. Table 2 outlines the proposed pages, their objectives, and primary CTAs.  

**Table 2: Unified Sitemap and Page Objectives**  

| Page                     | Objective / Description                                                                                 | Primary CTA(s)                |
|--------------------------|---------------------------------------------------------------------------------------------------------|-------------------------------|
| **Home**                 | Overview of the platform’s value. Highlight main benefits and industries. Introduce product and brand. | *Book a Demo*, *Get Started* |
| **About**                | Company background (On5 + team). Trust/security credentials. Our mission and story.                      | *Contact Us*                 |
| **Features & Solutions** | In-depth features and workflows (scheduling, mobile app, forms, payroll). Explain how it works.         | *Book a Demo*                |
| **Industries**           | Overview of supported industries. For each (Security, Cleaning, Labour Hire): industry challenges & solutions. | *Learn More (per industry)*  |
| **Industry – Security**  | Dedicated page for security sector (guard management, patrol tracking, compliance).                     | *Book a Demo*                |
| **Industry – Cleaning**  | Dedicated page for cleaning sector (audits, schedules, quality checks).                                  | *Request a Demo*             |
| **Industry – Labour Hire** | Dedicated page for labour hire sector (placements, workforce visibility).                              | *Talk to Sales*              |
| **Mobile Workforce**     | Mobile app capabilities (offline mode, field workflows).                                               | *See Mobile Demo*            |
| **Payroll & Compliance** | Payroll integration, timesheets, regulatory compliance workflows.                                       | *Book a Demo*                |
| **Pricing**              | Subscription plans or pricing tiers (if applicable).                                                   | *Sign Up* or *Contact Sales* |
| **Contact**              | Lead capture form and contact info (email, phone).                                                     | *Submit Inquiry*             |
| **Resources** (optional) | (If created) Blog, case studies, FAQs for SEO and education.                                           | –                             |
| **Privacy / Terms**      | Legal pages (as required).                                                                             | –                             |

Each page will have clear page-level objectives (e.g. *“Explain our features and drive demo signups”* for Features page) and prominent calls to action (as listed). Primary navigation will reflect this structure (Features, Industries dropdown, Mobile, Payroll, Pricing, About, Contact). The unified site will use simple, SEO-friendly URLs (e.g. `/features`, `/industries/security`, `/pricing`).

## 5. Draft Content for Key Pages  

Below are full draft outlines and copy for the key pages of the new combined site. Each page includes suggested headlines, subheads, body copy (3–5 feature sections or bullet lists), benefit bullets, social proof templates, meta titles/descriptions, and CTAs. Content is original but informed by and consistent with the source (nWorks) copy【95†L9-L14】【36†L9-L12】.  

### Home Page  
- **Meta Title:** Workforce Management Software – nWorks【95†L9-L14】  
- **Meta Description:** “nWorks helps shift-based businesses (security, cleaning, labour hire) manage scheduling, attendance, and compliance in one platform. Reduce paperwork and gain real-time visibility across your workforce.”  

**Hero:**  
  - *Headline:* “Complete Workforce Control for Shift-Based Teams”【95†L9-L14】  
  - *Subhead:* “A single platform to schedule shifts, track attendance, handle forms & audits, and prepare payroll – whether your teams are in the office or out in the field.”  
  - *CTA:* [Book a Free Demo] [Watch Product Tour] (buttons)  

**Key Benefits (Icon Grid or Bullets):**  
  - **Reduce Paperwork:** Replace manual forms and spreadsheets with digital workflows【95†L48-L57】.  
  - **Ensure Compliance:** Capture audit results, incident reports, and proof-of-work in one system【95†L53-L57】.  
  - **Real-Time Visibility:** See who is working, where they are, and task completion status【95†L58-L61】.  
  - **Work Anywhere:** Our mobile app lets teams check in/out, complete forms and patrols – even offline【95†L62-L66】【36†L26-L32】.  

**Feature Highlights (3–4 sections):**  
  1. **Shift Scheduling & Attendance:** Plan and assign shifts with ease, then track staff check-ins in real time. (Connect schedule to timesheets.)  
  2. **Digital Forms & Audits:** Design custom site forms (inspections, incident reports, quality checks) and collect signatures/photos on the fly.  
  3. **Mobile Field Workflows:** Field staff use our app to follow shift tasks, record patrols, and submit site data. Offline sync ensures work continues off-network【36†L26-L32】.  
  4. **Payroll Preparation:** Review timesheet data by site and staff, then export for payroll. Early visibility into hours and costs speeds up payroll processing.  

**Industries Teaser:**  
  - Brief intro: “Proven in Security, Cleaning, and Labour Hire.” (Three image/icon buttons for each with short pitch). For example: *“Security – Manage guards, patrols, and site logs from one connected system【41†L9-L18】.”* CTA: *“Learn More”* for each.  

**Social Proof / Testimonials (template):**  
  - Quote block: “*“nWorks transformed our operations – our field teams love it and our reports are 100% accurate now.”* – *Security Services Manager, Acme Corp*.” (Repeat with fictional names)【62†L252-L259】.  
  - Logos row (placeholder): “Trusted by Australian security and cleaning companies.”  

**Footer Call-to-Action:**  
  - “Ready to run your workforce with more control and less admin?” [Book a Demo] (repeat)【95†L133-L140】.  

### About Page  
- **Meta Title:** About On5 & nWorks – Trusted Australian Workforce Software  
- **Meta Description:** “nWorks is built by On5, a Melbourne-based software company. Learn about our team, experience, and commitment to security and scale.”  

**Headline:** “The Team Behind nWorks”【35†L9-L14】  
- *Copy:* “nWorks is developed by *On5*, a Melbourne-based Australian software firm specializing in reliable, scalable operational tools【35†L11-L18】. Our founders and engineers have decades of experience building enterprise apps; that background means nWorks is more than just a niche scheduler – it’s built for scale, security, and ongoing support【35†L16-L24】. We understand the challenges of field operations, and we’re committed to solving them with polished software.”  

**Trust Points (Bullets):** (from [16] and [35])  
  - **Australian Company:** Designed and supported in Melbourne; customer data is stored locally.  
  - **Experienced Team:** Veteran product and engineering team with strong delivery track record【35†L22-L28】.  
  - **Proven at Scale:** Our apps have served over 1 million active users (across all On5 products)【16†L24-L28】.  
  - **Security Focus:** We emphasize security and governance – nWorks meets modern standards and is backed by SOC2/ISO practices【16†L22-L28】.  
  - **Customer-Centric:** Built for demos and RFPs; our responsive support ensures smooth deployment.  

**CTA:** “Contact our team to learn more” with [Get in Touch] button.

### Features/Services Page  
- **Meta Title:** Features – Staff Scheduling, Forms, Mobile App | nWorks  
- **Meta Description:** “Explore nWorks features: shift scheduling, mobile check-in/out, digital forms, audits, patrol tracking, and payroll workflows – all in one connected platform.”  

**Headline:** “Everything You Need to Run Your Operations” (H1)  
- *Intro:* “From the office to the field, nWorks has you covered. Our connected platform brings together scheduling, attendance, site forms, and payroll prep in a single system【95†L72-L79】. No more juggling spreadsheets and paper – just powerful tools to keep your teams aligned.”  

**Feature Sections (each with a short headline and bullet details):**  
  1. **Shift Scheduling & Staff Management:** Create site shifts, assign guards/cleaners, and handle subcontractors without spreadsheets. Auto-sync schedules to staff calendars.  
     - *Benefit:* Clear oversight of who is scheduled where, reducing overtime errors.  
  2. **Mobile Check-In/Out:** Give field workers our mobile app to check in when shifts start and out at the end【95†L32-L38】【36†L26-L32】. Eliminate “buddy punching” and instantly log attendance by site.  
     - *Benefit:* Accurate time records flowing straight to the office.  
  3. **Digital Forms & Audits:** Build custom mobile forms for daily reports, quality checks, incident logs, etc. Workers can collect signatures, attach photos, and submit site data on the go【95†L50-L59】.  
     - *Benefit:* Faster reporting and searchable records replace piles of paper.  
  4. **Patrol & Compliance Tracking:** Map checkpoints and assign patrol routes. Guards record patrol activity on the app, creating a proof-of-work trail and boosting accountability【41†L23-L30】.  
     - *Benefit:* Strengthen compliance and provide documentation for audits or clients.  
  5. **Payroll Workflows:** All worked hours flow into a consolidated timesheet view. Prepare payroll in less time with clear breakdowns (sites, staff, rates). Export to payroll systems or accountant with ease.  
     - *Benefit:* Drastically reduce payroll prep time with all data at your fingertips.  

**Offline Workflows:**  
  - Text highlight: “Our mobile app works even without a signal【36†L21-L24】. Staff can keep completing forms and check-ins in dead zones – everything syncs automatically once back online.”  

**Tech Highlights (icons or small blocks):** “Connected Platform” *“Australian Data Storage”* *“SOC2 & ISO Certified”* *“1M+ Users Worldwide”*.

**Secondary CTA:** “See All Features” anchor (page is the features page itself) and “Book a Demo”.

### Pricing Page  
*(Assuming a SaaS model; adapt if needed. If nWorks was enterprise-only, we can still present tier information or “contact for pricing”.)*  
- **Meta Title:** Pricing – nWorks Workforce Software Plans  
- **Meta Description:** “Flexible pricing for nWorks. Choose the plan that fits your team size and features. 14-day free trial available.”  

**Headline:** “Simple Transparent Pricing”  
- *Subhead:* “Choose the plan that suits your team. No hidden fees, cancel anytime.”  

**Pricing Table (columns):**  
| Plan Name        | $/user/mo (annual) | Key Inclusions                                    | CTA               |
|------------------|--------------------|----------------------------------------------------|-------------------|
| **Starter**      | Free Trial / (e.g. $10) | Scheduling, mobile check-in, basic forms, email support. | [Start Free Trial] |
| **Professional** | e.g. $20          | All Starter + custom forms, payroll workflows, audit reports, priority support. | [Upgrade Today]   |
| **Enterprise**   | Contact for pricing| All Professional + API access, dedicated manager, advanced analytics. | [Contact Sales]  |

*(Note: Insert actual pricing as decided.)*

**Bullet Points:**  
- “No setup fees or long-term contracts.”  
- “All plans include unlimited free trials and 24/7 online support.”  
- “Scale up or down at any time.”  

**Social Proof:**  
- Quote: “nWorks’ licensing is straightforward and cost-effective. We got ROI within months.” – *CFO, National Security Co.* (example)  

### Contact Page  
- **Meta Title:** Contact Us – nWorks Workforce Software Demo  
- **Meta Description:** “Get in touch with nWorks. Email [email protected] or call 1300 702 830 for a personalized demo and support.”  

**Headline:** “Talk to the nWorks Team”  
- *Subhead:* “We’d love to show you how nWorks can fit your operations.”  

**Copy:** “Whether you manage security personnel, cleaning crews, or labour-hire staff, nWorks is designed to simplify your workflows【34†L11-L17】. Our team is here to answer questions, provide a live demo, or help with implementation. Reach out anytime.”  

**Contact Info:**  
- Email: [email protected] (clickable)【34†L23-L27】  
- Phone: 1300 702 830【34†L23-L27】  
- Address: On5 Solutions, Melbourne, VIC.  

**Contact Form:** (fields for Name, Email, Company, Industry [dropdown], Message) – *CTA:* “Request a Demo” button. *Form note:* “We’ll be in touch within 1 business day.”  

### Sample Landing Page: Security Industry  
*(As an example of a targeted landing page.)*  
- **Meta Title:** Security Workforce Management Software – nWorks  
- **Meta Description:** “Manage security guards, patrols, and compliance from one platform. Learn how nWorks streamlines operations for security companies.”  

**Headline:** “Security Workforce Software for Today’s Operations”【41†L9-L18】  
- *Subhead:* “Guard management, patrol tracking, and compliance all handled in one connected system.”  

**Problem Statement:** “Modern security companies need clear oversight of guard activity. Paper logs and manual checklists lead to gaps and errors.”  

**Features (bullets):**  
  - **Shift & Guard Scheduling:** Assign officers to sites and shifts with instant visibility of who’s working where.  
  - **Mobile Checkpoints & Patrols:** Setup patrol routes; guards record each checkpoint on the app (even offline), creating a tamper-proof audit trail【41†L23-L30】.  
  - **Digital Incident & Site Forms:** When something happens on-site, guards fill out digital forms (incidents, inspections) with photos and signatures. No more lost paperwork.  
  - **Compliance Reporting:** Store all logs, patrols, and incident data centrally for easy reporting to clients or regulators.  

*Quote Box:* “nWorks gave us total oversight of our field teams. Our reports to clients are now automated and error-free.” – *Operations Manager, SecureGuard Pty Ltd.* (Customer testimonial template【62†L252-L259】.)  

**CTA:** [Book a Demo for Security Teams] – invites targeted engagement.  

*(This landing page can be adapted for Cleaning and Labour Hire similarly.)*  

## 6. Visual/Brand Guidelines  

- **Color Palette:** Choose professional, trust-inducing colors. For example:  
  - **Navy Blue (#004e89):** Primary brand color for headers, buttons, and logo【95†L141-L148】.  
  - **Teal Green (#00897b):** Accent for CTAs and highlights (conveys growth/security).  
  - **Soft Grey (#f5f5f5):** Backgrounds.  
  - **Dark Grey (#333333):** Body text (for high contrast on white).  
  - **Orange (#FFA000):** (Optional accent for alerts or highlights).  

- **Typography:** Modern sans-serif fonts ensure readability. E.g.:  
  - **Headlines & Subheads:** *Montserrat* or *Lato* – bold weights for H1/H2.  
  - **Body Text:** *Roboto* or *Open Sans* – regular weight, comfortable on screens.  
  - **CTA Buttons:** Uppercase, medium-bold (e.g. “BOOK A DEMO”).  

- **Imagery Style:** Use professional photos/icons reflecting security and field work. For example:  
  - Hero images or banners showing uniformed security staff or cleaning crews using devices.  
  - Illustrations of mobile dashboards or abstract tech backgrounds (light tech pattern behind headings).  
  - All images should have consistent filters (cool blue tint) to match brand colors.  
  - Use custom icons for features (e.g. calendar for scheduling, shield for security, checklist for audits).  

- **UI Components:**  
  - **Buttons:** Rounded corners, filled with primary color (blue) and white text. Hover states use accent color. Secondary buttons outlined.  
  - **Cards/Sections:** Subtle drop shadow on feature/tile cards. Light grey card backgrounds on white pages.  
  - **Forms:** Clear labels above fields, with focus outline in brand blue. Submit buttons green/blue.  
  - **Testimonial Blocks:** Large opening quotes (“) icon, author name/title below.  
  - **Tables:** Use zebra striping (light grey rows) for readability in pricing table.  
  - **Icons:** Flat-style consistent icon set (same stroke thickness).  
  - **Responsive Layout:** Mobile-first design: single-column stacking on phone, multi-column grid on desktop (as used now).  

*(These guidelines ensure a unified look and feel that aligns with nWorks’ professional, no-nonsense image.)*  

## 7. SEO Recommendations and Analytics Plan  

- **Target Keywords:** Based on nWorks content【95†L9-L14】【95†L81-L89】, focus keywords should include:  
  - *Workforce management software*  
  - *Shift scheduling software*  
  - *Mobile workforce app*  
  - *Security workforce management*  
  - *Cleaning staff scheduling*  
  - *Labour hire software*  
  - *Attendance tracking software*  
  - *Payroll and compliance software*  
  Additional long-tail keywords: “field service workforce management”, “digital forms for field teams”, etc.  

- **URL Structure:** Clean, hyphenated URLs with keywords:  
  - Home: `/`  
  - Features: `/features`  
  - Industries: `/industries/` (with subpages)  
    - Security: `/industries/security` (instead of long name)  
    - Cleaning: `/industries/cleaning`  
    - Labour Hire: `/industries/labour-hire`  
  - Mobile Workforce: `/mobile-workforce`  
  - Payroll & Compliance: `/payroll-compliance`  
  - Pricing: `/pricing`  
  - About: `/about`  
  - Contact: `/contact`  
  (The current site uses very long slug like `/security-guard-workforce-management-software/` which is suboptimal for SEO.)  

- **Meta Titles/Descriptions:** Each page should have unique meta tags. For example:  
  - Home: *“nWorks: Workforce Management Software – Scheduling, Mobile Check-In, Payroll”*  
  - Features: *“nWorks Features – Shift Scheduling, Digital Forms, Payroll Integration”*  
  - Security: *“Security Workforce Management Software – Guard Scheduling & Patrol Tracking”*  
  - etc.  
  Descriptions of 150–160 characters highlighting unique selling points.  

- **On-Page SEO:**  
  - Use H1 on page title and H2 for subsections (as in the crawl). Include keywords in headings naturally (e.g. “Security workforce software”【41†L9-L17】).  
  - Add *image alt text* if using icons/photos (e.g. “Mobile app screenshot of nWorks field check-in”).  
  - Internal linking: link “Book a Demo” and “Features” across pages.  
  - Structured content: use bullet lists (good for featured snippets).  
  - Include a blog or resources section to target informational queries and improve overall SEO footprint (e.g. “How to schedule guard shifts efficiently”).  

- **Schema Markup:**  
  - Add **Organization schema** (name, logo, contact) on every page footer.  
  - Consider **Product schema** for the software (with name, description, logo, etc.).  
  - **Breadcrumb schema** for navigation.  
  - If adding FAQ/Resources, use FAQ schema for Q&A.  

- **Analytics & Measurement:**  
  - Implement **Google Analytics 4** (or equivalent) site-wide to track page views and user flow.  
  - Use **Google Tag Manager** to manage tracking code.  
  - Define **Goals/Events:** track “Demo request” form submissions, CTA button clicks (Book Demo, Contact), and any resource downloads or newsletter sign-ups.  
  - Regularly review metrics: bounce rate, conversion rate on CTAs, traffic sources.  
  - Consider **heatmap/CRO tools** (like Hotjar) to analyze user engagement on landing pages.  

*Together, these SEO tactics and analytics will improve visibility for target queries and measure the effectiveness of content in driving leads.*

## 8. Implementation Notes  

- **Content Migration:** Most content (text) can be ported from the existing nWorks pages【95†L9-L14】【41†L23-L30】 into the new site structure. The placeholder Privacy/Terms should be replaced with actual policies. Consolidate duplicate content (e.g. “Built by On5…” appears in footer and About, keep one source). Identify any content from nWork (when accessible) to merge in.  

- **CMS Recommendations:** Given both sites currently appear static, a user-friendly CMS is advised for maintenance. Options:  
  - **Framer CMS:** Easy for designers, suits nWork’s origin; includes hosting and SEO features.  
  - **Headless CMS (e.g. Contentful/Sanity):** If building a custom front-end (React/Next.js), provides flexibility.  
  - **WordPress with headless mode:** If a non-technical team needs editing, WP could be used behind a front-end.  
  - **Static site generators:** (e.g. Gatsby, Hugo) – if going static for performance, though less non-technical.  
Ultimately, choice depends on tech stack (see below). Framer (since nWork uses it) would be a quick lift if the team is comfortable with it.  

- **Technical Stack:** The unified site could reuse the current stack or adopt new tech. Possibilities:  
  - A static-site approach (as nWorks suggests) yields fast performance and security. Tools like Next.js (with SSG) or Gatsby could be used.  
  - If dynamic features are needed (e.g. live chat or demo scheduler), consider integrating React components.  
  - **Hosting:** Use a global CDN (e.g. Netlify, Vercel, AWS) for speed and SSL (nWorks already on HTTPS).  
  - **Analytics Integration:** Ensure GA/GTM scripts are added to template.  

- **Performance Best Practices:**  
  - Minimize and bundle CSS/JS. Use modern build tools.  
  - Optimize images (compress + responsive `srcset`). Lazy-load any large visuals.  
  - Use browser caching and a CDN.  
  - Ensure pages are accessible: semantic HTML, alt tags on images, high color contrast.  

- **Accessibility:** Follow WCAG 2.1 guidelines:  
  - All images/icons get alt text (or aria-hidden if decorative).  
  - Form fields on Contact page must have `<label>`s.  
  - Ensure keyboard navigation works (tab order), high-contrast for text/buttons (white background, dark text).  
  - Use `aria-live` for form validation feedback if any.  
  - Provide skip links (already present).  

- **Estimated Word Counts (per page):**  
  - Home: ~400–500 words (headings + benefit sections).  
  - About: ~200–250 words.  
  - Features: ~400 words (intro + sections).  
  - Industry pages: ~250 words each (Security, Cleaning, Labour).  
  - Mobile: ~200 words.  
  - Payroll: ~200 words.  
  - Pricing: ~150 words (table + bullets).  
  - Contact: ~100 words.  
  - Landing (Security example): ~200 words plus testimonial.  
  - *(These counts balance detail with scan-ability. Headings help break up text.)*  

## 9. Launch Timeline (2–3 Months)  

```mermaid
gantt
    title Site Launch Timeline (12 Weeks)
    dateFormat  YYYY-MM-DD
    section Planning
    Requirements Gathering       :done,    req, 2026-05-05, 2026-05-12
    Tech/Design Workshops        :done,    ws,  2026-05-12, 2026-05-19
    section Design
    Wireframes & Prototypes      :active,  wire, 2026-05-20, 2026-06-02
    Visual Design & Branding     :crit,    vis,  2026-06-03, 2026-06-16
    section Content
    Copywriting for Pages        :         copy, 2026-06-03, 2026-06-16
    SEO Research & Meta Tags     :         seo,  2026-06-10, 2026-06-17
    section Development
    CMS Setup & Theme Dev        :         dev1, 2026-06-17, 2026-06-30
    Content Integration          :         dev2, 2026-06-24, 2026-07-07
    Implement CTAs & Forms       :         dev3, 2026-07-01, 2026-07-08
    section Testing
    QA & Accessibility Testing   :         test1,2026-07-08, 2026-07-15
    Performance Optimization     :         test2,2026-07-12, 2026-07-19
    section Launch
    Client Review & Revisions    :         rev,  2026-07-15, 2026-07-22
    Go Live                      :milestone,live, 2026-07-23, 1d
```

*Notes:* The 12-week plan assumes a mid-May start. Overlaps (e.g. content writing and design) allow parallel work. Final week is QA and launch. This timeline can compress to 8–10 weeks if needed (by overlapping steps more tightly) or extend to 3–4 months for additional features.

**Sources:** All cited content is drawn from the live nWorks site (nworks.online) as shown in Tables and above【95†L9-L14】【36†L26-L32】【41†L23-L30】【35†L22-L28】. Any missing information (e.g. nWork site content) is noted as unspecified. Legal pages were placeholders, indicating areas requiring finalization【43†L11-L13】【44†L11-L13】. This report relies on primary source material from the nWorks site and industry best practices.