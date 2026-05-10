# nWorks Competitive Gap Analysis Report

## 1. What nWorks Has That Competitors Don't

These capabilities represent nWorks' true competitive moats—features that are either entirely absent or poorly executed by the listed competitors within the Australian security, cleaning, and labour-hire context.

*   **True Offline-First Architecture for Field Operations:** Deputy and Connecteam require a connection to initiate or finalize shifts. nWorks allows check-ins, *patrol scanning*, and *incident logging* in a completely zero-bar state (e.g., basement carparks, remote mine sites). This is a hardware-level and software-level architectural advantage that generalist competitors cannot easily retrofit.
*   **Niche-Award Native Automation:** Deputy and When I Work allow you to *build* pay rules, but nWorks comes pre-loaded with the exact interpretive rules for the Security Industry Award, Cleaning Services Award, and Labour Hire Award. Competitors force the ops manager to become a payroll expert to set up the system; nWorks assumes that burden.
*   **Patrol Tracking Natively Tied to Payroll:** Samsara offers hardware-based GPS, and SafetyCulture offers standalone audits, but neither ties a missed patrol checkpoint directly to the employee's timesheet and pay calculation. In nWorks, guard tour compliance and wage compliance live in the same data model.
*   **Certification Expiry Blocking Rostering:** While HumanForce or Roubler might track certifications, nWorks' "certification awareness" in the smart rostering module actively prevents a manager from assigning a guard to a site if their CPR or security license expires before the end of that shift. This is a specific WHS/liability blocker that generic schedulers lack.

---

## 2. What Competitors Have That nWorks Currently Lacks

Specific features present in the competitive landscape that nWorks does not currently offer, mapped to the competitor that owns them.

*   **Client-Facing Visibility Portals:** *HumanForce, Deputy (via integrations).* Cleaning and security companies constantly field calls from clients asking "who is on site today?" Competitors offer read-only client portals; nWorks currently keeps data internal.
*   **Hardware Kiosk / NFC Badge Tap-In:** *Deputy, Samsara, Workforce.com.* nWorks relies on the worker's personal smartphone. If a phone is dead, lost, or confiscated (common in high-security clearance sites), there is no fallback physical clock-in method.
*   **End-to-End Employee Onboarding:** *Roubler, Employment Hero.* nWorks tracks compliance documents, but lacks the self-service onboarding flows (digital contract signing, TFN declaration, super fund selection) required to take a worker from "offer" to "ready to roster" without HR intervention.
*   **Advanced Conditional Logic in Audits:** *SafetyCulture (iAuditor).* nWorks has digital audit trails, but iAuditor allows deep branching logic (e.g., "If hazard found -> prompt for immediate photo -> force mandatory 'shutdown site' signature"). 
*   **Native Single Touch Payroll (STP) Phase 2 Engine:** *KeyPay/Employment Hero.* nWorks exports to Xero/MYOB, but KeyPay *is* the payroll engine. nWorks relies on the accounting software to handle the actual ATO transmission, creating a margin for export errors.
*   **Task-Level Job Costing:** *ClockShark.* Tracking time against a specific *task* within a site (e.g., "Strip floors" vs. "Empty bins" at the same location) to feed into quoting models for future cleaning bids. 

---

## 3. Features That Should Be Added

Prioritised by competitive impact (ability to win deals) and relative ease of implementation.

**Priority 1: High Impact / Medium Effort**
*   **Read-Only Client Portal:** A simple, URL-shareable dashboard for security/cleaning clients. Shows live roster, completed patrols/site audits, and who clocked in/out. *Why:* This single feature eliminates 20% of an ops manager's daily phone calls and is a massive deal-closer for nWorks sales teams. 
*   **Kiosk Mode (Tablet Clock-In):** Allow a site tablet to be locked into nWorks, acting as a digital punch clock via PIN or scanned worker QR code. *Why:* Solves the "dead phone" and "no-phone" policy problem without buying proprietary hardware.

**Priority 2: High Impact / High Effort**
*   **Automated Client Invoicing Engine:** If timesheets are approved and Award-compliant, nWorks should automatically generate a client invoice based on the contracted site rates, attaching the GPS patrol logs and audit reports as proof-of-service. *Why:* Bridges the gap between workforce management and accounts receivable.

**Priority 3: Medium Impact / Low Effort**
*   **Shift-Swapping / Drop Shifts (Worker App):** Allow workers to post a shift to a "shift board" for eligible peers to claim, subject to manager approval. *Why:* Reduces admin overhead for last-minute sick calls, a feature Connecteam uses heavily to win over cleaning businesses.

---

## 4. Features That Should Be Enhanced

Existing nWorks features that need deepening to solidify the moat against larger competitors.

*   **Enhance: Offline Mode → Conflict Resolution UI**
    *   *Current State:* Works offline and syncs.
    *   *How to Enhance:* When a worker checks in offline, but a manager deletes that shift online simultaneously, a data conflict occurs. nWorks needs a dedicated "Sync Conflicts" dashboard for ops managers to easily see, compare, and resolve offline vs. online discrepancies, rather than relying on generic error logs.
*   **Enhance: GPS Patrol Tracking → Automated Escalation Workflows**
    *   *Current State:* Checkpoints are scanned and logged.
    *   *How to Enhance:* If a checkpoint is missed by 15 minutes, the system should automatically trigger a tiered escalation: SMS to the guard -> Alert to the site supervisor -> Log a "Missed Patrol" incident in the compliance dashboard. It must move from *passive tracking* to *active enforcement*.
*   **Enhance: Award-Compliant Payroll → "Why did it cost this much?" Shift Breakdown**
    *   *Current State:* Auto-calculates penalties.
    *   *How to Enhance:* Ops managers often doubt automated payroll. Enhance the timesheet view to visually break down a 8-hour shift into its components (e.g., 4hrs base + 2hrs Saturday penalty + 1hr overtime + 1hr meal break). Transparency builds trust in the automation.
*   **Enhance: Team Communication → Shift-Contextual Chat**
    *   *Current State:* Built-in team comms and chat groups.
    *   *How to Enhance:* Prevent chat from becoming a noisy, sprawling Slack clone. Tie the chat directly to the specific shift/site. When the shift ends, automatically archive the chat thread into the shift report so client-specific instructions or incident discussions are permanently attached to that timesheet record.

---

## Priority Recommendation

**Immediate Focus (Next 60 Days): Build the Read-Only Client Portal & Kiosk Mode.**

nWorks is already winning on the *operational* backend (offline mode, Award math). Where it currently loses deals to HumanForce or Deputy is on the *stakeholder experience*. 

Security and cleaning ops managers are highly reactive to client demands. By giving them a link they can text to a client ("Here is your live portal to see tonight's guard patrol logs"), nWorks transforms from a "cost-saving tool for the back office" into a "revenue-protecting tool that wins contracts." Combined with a simple Kiosk mode to eliminate the final barrier to 100% clock-in compliance, these two additions will directly address the most common objections faced in the sales cycle without requiring massive architectural changes.