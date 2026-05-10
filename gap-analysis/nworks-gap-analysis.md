# nWorks — Competitive Gap Analysis
**Prepared by:** On5 Solutions Internal Research  
**Date:** May 2026  
**Method:** Structured competitive analysis using the nWorks Gap Analysis Prompt  
**Competitors Analysed:** Deputy, Connecteam, KeyPay (Employment Hero Payroll), HumanForce (formerly Tanda), Roubler, SafetyCulture (iAuditor), ClockShark, Samsara, When I Work, Workforce.com

---

## Executive Summary

nWorks operates in a well-populated workforce management SaaS market but holds a genuine and defensible niche: it is the only platform purpose-built for Australian compliance-heavy mobile workforces — specifically security, cleaning, and labour-hire. Most competitors were built for generic shift-based businesses (retail, hospitality, construction) and bolt on compliance as an afterthought. nWorks' core architecture starts from compliance and builds outward. That is a structural advantage that is hard to replicate.

The primary gaps are in enterprise integrations, advanced analytics, client-facing portals, and the absence of a public-facing trust/certification layer. These are buildable. The competitive moat that already exists — offline-first architecture, Australian Award depth, patrol tracking, and vertical specificity — is much harder for global competitors to replicate quickly.

---

## Section 1 — What nWorks Has That Competitors Don't

### 1.1 Australian Modern Award Depth (Genuine, Not Bolted On)
No competitor in the reviewed set has native, purpose-built support for the three Awards that govern nWorks' target industries:
- **Security Industry Award 2020** — penalty rates, allowances, fatigue provisions
- **Cleaning Services Award 2020** — split shift rules, weekend loadings, casual conversion
- **Labour Hire Award 2020** — host employer obligations, assignment pay rules

Deputy and KeyPay have general Award interpretation layers, but they are generic and require significant manual configuration. HumanForce has stronger Australian payroll than most but still treats security/cleaning as edge cases. nWorks builds the rules in by industry — no configuration required for a security business to be compliant out of the box.

### 1.2 Offline-First Architecture for Remote Sites
No competitor reviewed offers true offline-first mobile operations — where check-ins, incident logs, patrol waypoints, and timesheet data are written locally and synced automatically when connectivity is restored.

- **Deputy:** Cloud-dependent. No offline shift operations.
- **Connecteam:** Requires internet for core functions.
- **ClockShark:** GPS time tracking works offline but syncs on reconnect — closest competitor here, but no patrol or incident features.
- **Samsara:** Fleet GPS works offline but is a hardware-dependent platform, not a workforce app.

For Australian security businesses managing remote industrial sites, mining infrastructure, and rural properties — offline-first is not a nice-to-have. It is a deal-breaking requirement. nWorks is the only platform that treats this as a first-class feature.

### 1.3 Integrated GPS Patrol Tracking Within WFM
Every other platform either:
- Relies on third-party GPS/patrol integrations (Deputy + TrackTik, etc.)
- Offers GPS check-in only (ClockShark, Connecteam)
- Focuses on vehicle fleet GPS, not officer patrol routes (Samsara)

nWorks has GPS patrol tracking built natively into the same platform used for rostering, payroll, and incident reporting. An officer's patrol route, time on site, and check-in data all exist in the same record — no data reconciliation between systems.

### 1.4 Incident Logging Tied to Shift Records
SafetyCulture (iAuditor) is the market leader in mobile inspection and incident reporting — but it has no rostering, no payroll, and no workforce management. It is a standalone audit tool.

nWorks links incident reports directly to the shift, worker, and site where they occurred. This means an audit trail exists not just for the incident itself but for who was rostered, who actually attended, what their certification status was, and whether payroll was processed correctly for that shift — all from one record.

### 1.5 Vertical-Specific Positioning and Onboarding
All major competitors market to "any shift-based business." Their onboarding, help documentation, and default configurations assume hospitality, retail, or generic services.

nWorks' onboarding is built around the security, cleaning, and labour-hire operational model — site types, patrol structures, licensing requirements, Award categories, and sub-contractor management. This reduces setup time and reduces the risk of misconfiguration.

---

## Section 2 — What Competitors Have That nWorks Currently Lacks

### 2.1 Open API and Third-Party Marketplace
**Who has it:** Deputy (extensive API + 70+ integrations), Connecteam (Zapier + API), HumanForce, Roubler  
**Gap:** nWorks currently integrates with Xero and MYOB. Beyond those, there is no documented public API, no Zapier integration, and no integration marketplace. Businesses that use ServiceM8, simPRO, Salesforce, or industry-specific CRMs cannot connect nWorks without custom development.

### 2.2 In-App Onboarding and Digital HR File Management
**Who has it:** Roubler (strongest — full digital onboarding including licence uploads, right-to-work checks, bank details), Employment Hero, HumanForce  
**Gap:** nWorks tracks document expiry and certification compliance but does not handle the initial worker onboarding flow digitally. New staff still need to be onboarded externally and manually entered into the system. Roubler's onboarding module lets a worker complete their entire employment paperwork from a mobile phone before their first shift.

### 2.3 Client Portal / Customer-Facing Reporting Dashboard
**Who has it:** Samsara (client-facing fleet visibility), some enterprise security platforms (Trackforce, TrackTik)  
**Gap:** Security and cleaning businesses often need to prove service delivery to their clients — showing patrol completion rates, attendance records, and incident logs. Currently this requires exporting reports from nWorks and sending them manually. A client-facing portal where the end-client can log in and view their site's live service data would be a significant differentiator in enterprise contract sales.

### 2.4 Fatigue Management and Rostering Rule Enforcement
**Who has it:** HumanForce (strongest fatigue module in the Australian market), Workforce.com  
**Gap:** While nWorks handles Award-compliant pay calculations, it does not appear to have automated rostering guardrails that prevent a manager from scheduling a worker into a fatigue breach. HumanForce flags and blocks shifts that would create consecutive hour violations, minimum rest period breaches, or maximum weekly hour exceedances before the roster is published.

### 2.5 Advanced Workforce Analytics and Predictive Reporting
**Who has it:** Workforce.com (analytics-first platform), Deputy (labour cost forecasting), HumanForce  
**Gap:** nWorks provides shift reports and labour usage data but lacks predictive analytics — labour cost forecasting by site/contract, overtime risk alerts, demand-based scheduling suggestions, and revenue-per-site profitability reporting. Businesses with 20+ sites need this to make proactive staffing decisions rather than reactive ones.

### 2.6 Applicant Tracking and Talent Pipeline
**Who has it:** Roubler (built-in ATS), Employment Hero (full HR suite)  
**Gap:** Security and cleaning businesses experience extremely high staff turnover. There is no candidate pipeline or applicant tracking module in nWorks — hiring managers must use a separate ATS, then manually create the worker profile in nWorks after hire. A lightweight pipeline that captures applicants, tracks licence/certification status pre-hire, and converts to an active worker record on hire would reduce significant admin friction.

### 2.7 In-App Qualifications and Licence Verification (Third-Party)
**Who has it:** Some enterprise security platforms  
**Gap:** nWorks tracks licence expiry dates but relies on the manager to manually upload and verify documents. There is no integration with licensing bodies (e.g. ASIAL accreditation databases, state security licence registries) to automatically verify that a licence number is current and valid before the worker is rostered.

### 2.8 Shift Marketplace / Open Shift Bidding
**Who has it:** Deputy (shift marketplace), When I Work, Connecteam  
**Gap:** When a shift becomes available due to a no-show or cancellation, nWorks requires a manager to manually find and assign a replacement. A shift marketplace where available, qualified workers can self-nominate for open shifts — filtered by site certification, Award type, and availability — would reduce the manager's reactive workload significantly.

---

## Section 3 — Features That Should Be Added

Prioritised by competitive impact and implementation feasibility:

### Priority 1 — Shift Marketplace (Open Shift Self-Nomination)
**Why:** Reduces the single most stressful manager task — finding last-minute cover. Every competitor in the space offers this. Workers see available shifts matching their qualifications and location; managers approve with one tap.  
**Complement:** Directly extends the existing rostering engine. Certification and Award filters already exist — the marketplace just exposes unfilled shifts to the qualified worker pool.

### Priority 2 — Client-Facing Service Portal
**Why:** Security and cleaning businesses sell ongoing service contracts. Clients demand proof of delivery. A read-only portal showing patrol completion, attendance verification, and incident logs per site would turn nWorks into a client retention tool, not just an operations tool. This is a direct competitive advantage in enterprise contract acquisition.  
**Complement:** All the underlying data already exists in nWorks. The portal is a presentation layer on top of existing patrol, attendance, and incident records.

### Priority 3 — Digital Worker Onboarding Flow
**Why:** The biggest adoption friction point for any WFM platform is getting workers into the system correctly. A mobile-first onboarding flow — where a new hire receives a link, uploads their licence, fills in their bank details, and signs their employment docs — removes a significant admin burden from operations managers.  
**Complement:** Connects directly into the existing certification tracking and compliance document module.

### Priority 4 — Zapier / Public API
**Why:** Businesses use 5–10 software tools simultaneously. Without an API, nWorks cannot connect to CRMs, job management platforms (simPRO, ServiceM8), HR systems, or reporting tools. This is a ceiling on addressable market — mid-market and enterprise won't adopt a platform with no integration pathway beyond Xero and MYOB.  
**Complement:** Exposes existing roster, attendance, payroll, and compliance data to the wider software ecosystem.

### Priority 5 — Fatigue and Compliance Rostering Guardrails
**Why:** Security businesses operating under the Security Industry Award have strict fatigue provisions. A manager scheduling someone for a 12-hour night shift after a previous 10-hour day shift creates a legal liability. Automated guardrails that flag this before publishing the roster — not after — protect the business and remove a compliance risk.  
**Complement:** The Award engine and rostering module are already present. This is logic layered on top of existing data.

### Priority 6 — In-App Incident Escalation and Notification Workflows
**Why:** Currently incident reports are logged but the escalation path (who gets notified, what SLA applies, when it escalates to management) is manual. Automated escalation workflows — especially for security incidents — would make nWorks critical infrastructure for enterprise clients rather than a nice-to-have.

---

## Section 4 — Features That Should Be Enhanced

### 4.1 GPS Patrol Tracking → Full Patrol Audit and Client Reporting Layer
**Current state:** Officers can be tracked on patrol and waypoints logged.  
**Enhancement:** Add geofence-based mandatory checkpoint verification (officer must be within X metres of a checkpoint before the patrol can be marked complete), patrol completion rate dashboards per site, and automated client patrol reports generated and emailed on a schedule. This turns patrol tracking from an internal operational tool into a client-facing service proof system.

### 4.2 Offline Sync → Conflict Resolution and Supervisor Override
**Current state:** Data written offline syncs when connectivity is restored.  
**Enhancement:** Add a conflict resolution interface for supervisors — so when an offline sync creates a data conflict (e.g. two managers edited the same shift while offline), there is a clear resolution UI rather than a silent overwrite. Also add supervisor override capability — the ability for a senior manager to push authoritative data to offline devices when they reconnect.

### 4.3 Compliance Document Tracking → Proactive Risk Scoring
**Current state:** Document expiry dates are tracked and alerts are sent when a licence is about to expire.  
**Enhancement:** Build a per-worker and per-site compliance risk score — a live indicator that aggregates: days until licence expiry, number of expiring documents, shift coverage risk if that worker cannot be rostered, and whether a replacement with equivalent certifications exists in the pool. This turns reactive expiry alerts into proactive risk management.

### 4.4 Chat Groups → Structured Operational Communication with Shift Context
**Current state:** Built-in team chat groups for communication.  
**Enhancement:** Bind chat threads to specific shifts, sites, or incidents. A message sent in a site-specific channel should automatically attach to the shift record for that site on that date — creating a communication audit trail that is retrievable during a Fair Work investigation or client dispute. Add broadcast-only supervisor channels for critical operational announcements.

### 4.5 Payroll Integration → Two-Way Real-Time Sync with Payroll Exceptions Dashboard
**Current state:** Data syncs to Xero and MYOB for payroll processing.  
**Enhancement:** Add a payroll exceptions dashboard inside nWorks — showing any shifts where the Award calculation differs from what was submitted to payroll, any workers approaching overtime thresholds before the pay period closes, and any mismatches between rostered hours and clocked hours that would create a pay discrepancy. This makes nWorks the compliance verification layer before data ever reaches the payroll system.

### 4.6 Rostering → AI-Assisted Roster Suggestions Based on Historical Patterns
**Current state:** Manual roster creation with availability and certification awareness.  
**Enhancement:** Use historical attendance data, shift acceptance rates, and worker performance records to suggest optimal roster assignments — flagging workers with high no-show history, suggesting workers who consistently accept shifts at specific sites, and pre-filling repeating roster patterns. This reduces the time a manager spends building the weekly roster from hours to minutes.

---

## Competitive Priority Matrix

| Feature / Gap | Impact | Effort | Priority |
|---|---|---|---|
| Shift Marketplace | High | Medium | **P1** |
| Client-Facing Portal | Very High | Medium | **P1** |
| Digital Onboarding | High | Medium | **P2** |
| Public API / Zapier | Very High | High | **P2** |
| Fatigue Guardrails | High | Low | **P1** |
| Patrol Audit Layer | Very High | Low | **P1** |
| Compliance Risk Score | High | Medium | **P2** |
| Payroll Exceptions Dashboard | High | Low | **P1** |
| AI Roster Suggestions | Medium | High | **P3** |
| Incident Escalation Workflows | High | Medium | **P2** |
| Licence Verification API | Medium | High | **P3** |

---

## Conclusion

nWorks holds a defensible and genuinely differentiated position in a crowded market. The offshore competitors (Deputy, Connecteam, When I Work) cannot easily replicate the Australian Award depth or the offline-first architecture — these require years of compliance domain knowledge and a fundamental architectural decision that global platforms have already made the opposite way on.

The most urgent gaps to close are:
1. **Shift Marketplace** — removes the most painful manager pain point, builds itself
2. **Client Portal** — unlocks enterprise contract sales, differentiates from all current competitors
3. **Fatigue Guardrails + Payroll Exceptions Dashboard** — deepens the compliance moat with minimal build effort
4. **Public API** — removes the ceiling on addressable market

The features that should be enhanced first are **GPS Patrol → Client Reporting** and **Compliance Document → Risk Scoring** — both leverage existing data assets and require primarily a presentation/logic layer rather than new infrastructure.

nWorks does not need to be everything. It needs to be the undisputed choice for Australian security, cleaning, and labour-hire — and the gaps identified above are the clearest path to making that positioning unassailable.

---

*Gap Analysis prepared using the nWorks Competitive Analysis Prompt — On5 Solutions, May 2026*
