# Dhanbad PetCare
## Product, service operations & engineering source of truth
Version 1.0 | 15 December 2026 | Draft for founder and partner approval

**Owner:** Chiti Technologies (proposed operating entity; verify legal registration). **Market:** Dhanbad city, Jharkhand only. **Public product:** Dhanbad PetCare (working name). **Administration:** Chiti Console, not a second public admin application. **Status:** Proposed specification, not an assertion of existing functionality, signed partners, or legal approval.

**Authority rule:** This document defines proposed requirements. Approved changes must update the requirement ID, decision log, affected workflows, interface contracts and acceptance tests before implementation. The live backend, not this document or the browser, is authoritative for transactional state. The prototype is illustrative, with fictional inventory and demo records. No client-owned PawNect designs, code or data may be reused without explicit rights.

## 01 | Product charter and scope

**Mission:** Make routine pet care reliably accessible within Dhanbad, with one place for veterinary appointment coordination, essentials and continuity of care. Operate as a non-clinical coordination and commerce service; registered vets retain medical responsibility. Initial operating model: one consenting registered veterinarian, one verified shop, founder as operator, on-demand delivery partner. No inventory, rented clinic or salaried staff assumed.

| Release | Included | Excluded / gates |
|---|---|---|
| R0 validation | Partner agreements, WhatsApp operations, consent, 20 interviews, first paid orders | No live payment integration or health-data collection beyond necessary consented records |
| R1 pilot | Responsive web, address coverage, vet booking, shop catalogue/cart, orders, pet profiles, reminders, support, Console monitoring and audit | No telemedicine, emergency ambulance, prescribing, pharmacy, free unlimited care, live tracking |
| R1.1 | Membership after validation, scheduled reorders, additional vet/shop, verified reviews | No auto-renew until payment and mandate compliance verified |
| R2 | Grooming via verified partners, additional Dhanbad zones, richer partner self-service | Outside Dhanbad only by new approved plan; research data only under separate ethics/governance |

**Pilot targets (not demand forecasts):** 100 registered households, 120 monthly delivered orders, 40 paying members by month 3; >=90% confirmed orders delivered within agreed window, >=90% booking decisions within published service hours, zero unresolved critical safety/privacy incidents. Validate repeat demand, real contribution margin and actual operational workload before expansion.

**Service boundaries:** Dogs and cats in R1; community animals referred to appropriate professionals, not physically handled by untrained staff. Clinical charges go directly to vet; shop is seller of record initially; platform collects separately disclosed coordination/delivery/membership fees only under approved settlement model. No referral commissions on medical fees. No medicines, vaccines, injectables, diagnosis, AI medical advice, claims of emergency availability or treatment guarantees.

## 02 | Decisions, service areas and operating assumptions

| ID | Proposed rule | Owner / verification |
|---|---|---|
| DEC-01 | One shop + one registered vet; non-exclusive; both onboarding candidates only | Founder; signed agreements and credential checks |
| DEC-02 | Launch in a manually approved 3 km road-service radius around shop; no district-wide promise | Ops; shop address, routes, costs and coverage test |
| DEC-03 | Candidate clusters Nawadih, Dhaiya, Hirapur, Saraidhela; Bank More/Gobindpur later if viable | Ops; precise eligible addresses unknown |
| DEC-04 | Published hours and slots set by partners; requests outside hours queued with explicit next response time | Ops/vet/shop |
| DEC-05 | Clinic fee ₹300–500; home visit ₹600–1,000 as planning range; actual vet sets price | Vet; no assumed quote or live availability |
| DEC-06 | Delivery ₹59 scheduled / ₹99 priority only when capacity permits; 8% retail service fee assumed | Shop/ops; signed margin agreement |
| DEC-07 | Plus ₹149/month, ₹30 monthly delivery credit, no clinical benefit; R1.1 feature flag OFF initially | Founder/CA; cancellation/credit terms |
| DEC-08 | Cash/UPI to shop or vet; platform fees separately receipted; online gateway later if compliant | CA/legal; GST, settlement and refund rules |
| DEC-09 | Chiti Console is privileged control plane; public website has no admin interface | Engineering; inspect actual Console repo before integration |
| DEC-10 | English-first with Hindi-friendly language and bilingual critical safety messages | Design/ops; native review before release |

Coverage algorithm: normalize address + pin, geocode only with permission or manual landmark, evaluate published zone and partner capacity; PENDING when uncertain, ELIGIBLE only after service check, OUT_OF_ZONE with callback/waitlist, do not accept paid order before confirmation. Vet clinic bookings may be offered to Dhanbad residents outside delivery radius if explicitly allowed; home visits require separate vet-approved area. Never infer coverage from pincode alone.

Hours, prices, location, WhatsApp number, legal entity, partner names, payment provider credentials and refund SLA are launch blockers until configured. Prototype values must never be published as verified business facts.

## 03 | Actors, permissions and access boundaries

| Actor | Allowed | Not allowed |
|---|---|---|
| Visitor | Read public content, coverage enquiry, catalogue, published vet profile, help | Access medical records or private data |
| Pet parent | Manage own household, pets, addresses, booking/order requests, consent and support | See another household or edit vet-issued records |
| Vet | Manage assigned availability and decisions; issue or amend own clinical records, with attribution | See unrelated customers; set retail prices; view platform finances |
| Shop | Manage assigned catalogue, stock, accepted orders, invoices, returns | See pet health history, vet notes or other shop data |
| Delivery partner | Minimum assigned address/contact, pickup/delivery status, incident report | Access medical records, payment secrets or order history |
| Support/ops | Verify coverage, coordinate requests, resolve tickets, view minimal masked records | Diagnose, impersonate clinician, edit prescriptions, unapproved refunds |
| Finance | Reconcile invoices, payments, settlements, approved refunds | Unnecessary clinical or identity data |
| Founder/admin | Console business config, partner approval, status and audit, role grants | Override clinical decisions, forge clinical documents, erase audit evidence |
| System worker | Scoped reminder/event delivery and reconciliation | Arbitrary user access or privilege escalation |

RBAC enforced server-side per tenant, role, resource owner and assignment. MFA required for staff. Deny-by-default. Staff access reason logged for sensitive record views; no broad medical export by default. Vet corrections are signed amendments, never silent edits. Separate support and financial approval when team grows; founder pilot uses documented second review for sensitive adjustments when feasible.

## 04 | Public information architecture & screen inventory

Routes below are proposed Next.js App Router paths; dynamic segments are written in brackets. Desktop header: brand/location, Care, Shop, How it works, Help, My account/cart. Mobile: compact header + bottom navigation (Home, Care, Shop, My pets, Help), cart accessible from shop/header. Booking and checkout use stepwise responsive flow with persistent summary on desktop, sticky non-obscuring CTA on mobile. Public routes indexable; account/checkout/records noindex and authenticated where applicable.

| ID | Route / screen | Main content and actions |
|---|---|---|
| S01 | / | Value proposition, coverage, care cards, essentials, process, FAQ, safety notice |
| S02 | /service-area | Address check, eligible/pending/outside, waitlist consent |
| S03 | /care | Available services, vetted provider cards, clinic/home distinction |
| S04 | /care/vets/[id] | Verified identity, registration display as approved, clinic, fees, hours, policies |
| S05 | /booking/new | Pet, service, request slot, contact, review, consent, submit |
| S06 | /booking/[id] | Status, confirmed slot, directions/contact, cancel/reschedule/support |
| S07 | /shop | Categories, search, sort, availability, seller, prices, empty/error states |
| S08 | /shop/[slug] | Product details, variant, size, price, seller, ingredients/label if available |
| S09 | /cart | Quantity, removal, subtotal, estimate, unavailable-item handling |
| S10 | /checkout | Address, slot, confirmed prices, seller/payment breakdown, terms |
| S11 | /orders/[id] | Status timeline, receipt/invoice links, support, return request |
| S12 | /account | OTP/session, profile, addresses, consent preferences, account exit |
| S13 | /account/pets | Household pet list, add/edit/archive |
| S14 | /account/pets/[id] | Health card, vet records, owner uploads, due reminders |
| S15 | /account/appointments | Upcoming/past, cancellations and reschedule |
| S16 | /account/orders | Active and past orders, reorder with fresh quote |
| S17 | /membership | Plan terms, fee, eligibility, credit balance, cancel; feature flag |
| S18 | /help | Support ticket, safety referral, hours, FAQs; no diagnostic triage |
| S19 | /community-care | Verified public contacts, welfare referrals, rabies safety notice |
| S20 | /about | Local service model, real partner identities only after consent |
| S21 | /legal/[slug] | Terms, privacy, cancellation/refund, delivery, grievance, accessibility |
| S22 | /partners | Vet/shop interest form; not self-publish |
| S23 | /status | Planned maintenance and service interruption, no private data |
| S24 | global states | Loading, offline, empty, forbidden, expired session, error, 404, success |

**Design contract:** warm cream canvas, deep evergreen primary, terracotta accent, legible system font, 8px grid, desktop max width 1200px, 12-column desktop / 8 tablet / 4 mobile grid. Breakpoints proposed 360/768/1024/1280 px; no horizontal scrolling at 320 px. WCAG 2.2 AA target, 44px minimum recommended interactive hit area, visible focus, semantic labels, keyboard navigation, reduced motion, captions, non-color status, accessible form errors and polite live updates. Test Hindi line wrapping. Clear INR pricing and Asia/Kolkata dates. No fake testimonials, ratings, availability, partner logos or emergency claims.

## 05 | Workflow catalogue and implementation rules

Each workflow has a stable ID; triggers, states, exception rules and Console evidence below are acceptance requirements. Every workflow must support loading, empty, failure, retry and permission-denied where relevant. All writes require validation, authorization, idempotency for retries, and an auditable outcome. Requests are not promises until explicitly confirmed by the responsible partner.

### WF01 | Discover, locate and check coverage (S01–S02)
- Entry: direct link, QR at partner premise, search engine, referral. Visitor sees Dhanbad-only scope, published hours and service categories; selects locality or enters pin/landmark. Location permission optional, never required for browsing.
- System evaluates active delivery/home-visit zones independently. Returns eligible, pending manual check or outside zone; user may request callback with consent. Preserve selection within session; do not expose exact location publicly.
- Console: coverage enquiries, zone version, lead source, response deadline, conversion, rejected reason. Admin can suspend zone for congestion/weather; affected pending orders require notification.
- Acceptance: unsupported address cannot place a delivery order; location denial allows manual entry; changing address revalidates quote; visitor can still view public catalogue.

### WF02 | Account verification and consent (S12)
- Guest can browse, build cart or begin booking; verified contact is required before committing request. Enter mobile, request OTP, verify, create household or recover existing account. Capture optional name; separate required transaction notices from marketing consent. Adult account holder responsible for pets.
- States: anonymous → challenge sent → verified → active; blocked/rate limited/expired/retry; sign out revokes session. OTP provider outage allows saved draft, not insecure fallback. No hard-coded OTP in production.
- Console: masked identity, verified timestamp, consent version/source, login failures, account status; never store plaintext OTP or expose it in logs. Account merge requires proof of ownership and audited approval.
- Acceptance: rate limits, replay prevention, duplicate-phone recovery, account ownership checks, explicit consent withdrawal and account deletion request.

### WF03 | Pet onboarding and household profile (S13–S14)
- Add pet: name, species (dog/cat), sex optional, estimated age/DOB with uncertainty flag, breed optional, weight if known, owner relationship, neuter status optional, photo optional. No mandatory breed or weight for strays; community case not automatically a household-owned animal.
- Save, edit owner-supplied fields, archive rather than destroy linked history. One account supports multiple pets. Ownership transfer is a support-assisted process with separate consent and record visibility review.
- Console: pet count, species, profile completeness, duplicate review; staff cannot change vet-issued data. No public pet profiles by default.
- Acceptance: unknown age supported; invalid future birth date blocked; records remain linked after archive; cross-household access rejected.

### WF04 | Veterinary partner onboarding (S22 → Console)
- Founder creates application or receives interest. Collect legal name, registration number/state, qualification, private-practice eligibility, clinic address, contact, service hours, service types, coverage, fee and policies, agreement and publication consent. Verify with issuing authority; retain verification evidence with access restriction.
- States: lead → submitted → verification → changes requested → approved → active; suspended/rejected/withdrawn. Publish profile only after approval; private documents never public. Reverify on expiry/credential change; suspended vet gets no new requests and active cases are safely reassigned or referred.
- Console: credential checklist, agreement version, review notes, reviewer, publication preview, renewal alerts. No auto-approve.
- Acceptance: expired/unverified partner not bookable; approved fee changes apply prospectively; public display never claims affiliation without consent.

### WF05 | Vet discovery and service detail (S03–S04)
- Display actual approved vet(s), clinic vs home visit, service fee or quote-required, real availability scope, address and accessibility notes if verified. Distinguish request-based appointment from instant booking. Home visit requires separate location check.
- User selects consultation type and reads cancellation policy. No fake reviews, live wait times, clinical rankings or emergency claim. If no active vet, show support contact/referral and no book button.
- Console: profile publish versions, service config, availability exceptions, enquiry funnel, impression-to-request metrics (aggregate, no symptom tracking).
- Acceptance: unavailable/paused service disabled; fee shown before commitment or clearly marked quote required; clinic directions only after real address configured.

### WF06 | Request veterinary appointment (S05–S06)
- Choose pet or add pet, clinic/home visit, preferred date and time window, brief non-diagnostic reason optional, verified contact, home address if required. Display vet fee paid directly; service request is not appointment confirmation. Show safety escalation copy before form and consent to share minimum contact details with assigned vet.
- Submit with unique request key. Status REQUESTED; notify operator and vet. Vet confirms proposed slot and fee, offers alternative, declines, or asks operator for clarification. Parent accepts alternative; atomically reserve capacity. Confirmed notice includes actual place, time, fee and cancellation rule.
- States: DRAFT → REQUESTED → OFFERED/CONFIRMED/DECLINED/EXPIRED; OFFERED → CONFIRMED/DECLINED/EXPIRED; CONFIRMED → CHECKED_IN → COMPLETED or CANCELLED/NO_SHOW. No confirmation before partner acceptance. Expiry releases reserved slot.
- Console: appointment queue by aging, vet decision, time changes, consent, contact attempts, fee snapshot, safety flag, status history. SLA configured by service hours, not hard-coded guarantee.
- Acceptance: double-submit produces one request; simultaneous confirmations cannot overbook; fee changes require new acceptance; expired offer cannot confirm; no clinical information in public analytics.

### WF07 | Appointment reschedule, cancellation and no-show (S06/S15)
- Parent asks to reschedule or cancel with reason optional; operator/vet confirms new slot or leaves old confirmed until replacement approved. If cancelled, release capacity and notify all parties. No-show only after vet/ops verification, not automatically at start time. Vet cancellation triggers alternative or referral; no forced reassignment.
- Clinical fees/refunds are handled by vet per disclosed policy; platform fees follow separate approved terms. Track no-show and repeated cancellations without denying essential emergency referral.
- Console: reschedule pending queue, fee/refund responsibility, reason codes, timeline, notice delivery.
- Acceptance: cancelled slot not bookable as same appointment; original history immutable; duplicate cancel safe; parent sees latest appointment and reason.

### WF08 | Veterinary visit and health record (S14/S15)
- Vet checks in or marks attended, completes clinical assessment independently, records only necessary structured metadata and uploads signed prescription/record if authorised. Parent sees vet-issued document, date, provider and source; owner upload labeled unverified. No platform diagnosis, prescriptions, drug recommendations or dosage calculators.
- Record states: draft (vet only) → issued → amended/superseded; parent can dispute via support. Vet adds follow-up due date only if appropriate. No appointment closure by automated inference.
- Console: completion status and record existence; clinical content restricted to authorised clinical roles or exceptional logged access. Vet retains responsibility for clinical records and correction.
- Acceptance: vet A cannot edit vet B record; parent cannot change clinical document; staff cannot fabricate record; download is short-lived authorised link; amendment retains original version.

### WF09 | Vaccination and preventive reminders (S14)
- Record vaccine/service type as entered by vet or owner; source and verification explicit; next due date set by vet or clearly marked owner-entered. Parent opts in to channels, sets reminder preferences and snoozes. Reminder links to booking request, not automatic vaccine schedule advice.
- Scheduler uses Asia/Kolkata, dedupes by pet/record/due/channel, avoids sending sensitive text to shared devices, honours opt-out. Recompute after amendment; do not send archived pet reminders.
- Console: due counts, delivery status, failure/retry, preference/audit; no medical inference.
- Acceptance: missing due date does not guess; expired/revised dates update; reminder cancellation races handled; messages do not claim medical necessity.

### WF10 | Shop onboarding and catalogue governance (S22 → Console)
- Record seller identity, registration/tax status, shop location, fulfilment area, business contacts, settlement details in secure store, signed agreement, return policy, product exclusions. Verify invoices and authorised supply; review terms and pilot SKU list. Approval before listing.
- States: lead → verification → approved → active/suspended; SKU draft → review → active/out_of_stock/paused/archived. Assign seller, SKU, species, pack size, brand, price in paise, applicable MRP, tax treatment, availability, image rights, shelf-life/expiry process.
- Only ordinary pet food/accessories/hygiene in R1. No prescription or vaccine/injectable, no repacked/expired products without compliant approved process. Shop remains seller of record; do not imply platform ownership.
- Console: partner status, SKU approval, product completeness, stock freshness, returns, margin and reconciliation. Acceptance: inactive seller hidden; prohibited SKUs rejected; MRP/price checks; updates versioned and not retroactive.

### WF11 | Browse and search essentials (S07–S08)
- Filter species, category, brand, pack size, available items, price; search name and synonyms; show actual seller, clear pack/quantity, price and stock status. Product page displays label information, usage as manufacturer directs, warnings where provided, delivery eligibility and return policy.
- User adds variant; quote is indicative until stock and price revalidated. Empty search suggests categories; unavailable item offers notify or substitution consent later, never silent switch. Catalogue browsing accessible outside delivery zone.
- Console: searches (aggregate), product views, availability changes, add-to-cart, category performance. Acceptance: variant price matches cart; stale inventory labeled or blocked; image alt; no unsupported medical claims or review fabrication.

### WF12 | Cart and quote (S09)
- Guest or logged-in cart, quantity changes, delete, subtotal, delivery estimate, tax/fees disclosure per approved model. Revalidate inventory, limits, seller, zone, delivery capacity, credit and prices when opening checkout. Single shop per order in R1; no multi-seller split.
- Quote immutable snapshot with currency INR, items, fees, credit, taxes, validity, seller and delivery choice. Price changes show old/new and require fresh acceptance. Reserve stock only when shop confirms or controlled temporary reservation; expiry releases stock.
- Console: cart funnel anonymous or account-scoped, quote mismatch, abandoned quotes aggregated. Acceptance: quantity cap, negative price impossible, rounding in integer paise, expired quote blocks submission, no client-side fee authority.

### WF13 | Checkout and order request (S10–S11)
- Verify contact, select validated address, delivery option/window, display product amount payable to seller and separately disclosed service/delivery amount, policy acknowledgement. Create order with immutable accepted quote and idempotency key. Initial request not guaranteed stock; do not capture payment before approved confirmation flow.
- Shop accepts stock and exact pack sizes, rejects or proposes explicit alternative; parent accepts new quote for substitution or cancels. Reserve stock and assign delivery only after confirmation. Notify customer with order ID and next step.
- States: DRAFT → REQUESTED → CONFIRMED/REQUOTE/REJECTED/EXPIRED; REQUOTE → CONFIRMED/CANCELLED/EXPIRED; CONFIRMED → PACKING → READY → PICKED_UP → OUT_FOR_DELIVERY → DELIVERED. Cancellation/failed delivery branches defined in WF15. Separate order, fulfilment and payment status.
- Console: requests, seller acceptance, aging, quote snapshot, inventory issue, customer consent, courier and payment status. Acceptance: double request deduped, no hidden charges, invalid zone blocked, declined shop order no charge, quote acceptance audited.

### WF14 | Packing, dispatch and proof of delivery (S11)
- Shop picks correct sealed items, validates expiry and quantity, issues invoice, marks ready. Ops assigns verified rider and shares minimum pickup/drop details. Rider accepts, verifies pickup, reports out for delivery, records delivery time and one-time handoff proof or agreed contactless method without unnecessary photos.
- Customer sees milestones and promised window, not live tracking unless later implemented. Failed handoff: reason code, contact attempts, safe return to shop, reschedule/new fee with consent. Rider must not carry vaccines/controlled medicine or handle animals.
- Console: dispatch board, assignment, delivery SLA, failed attempts, proof reference, cash collected (if applicable), incident queue. Acceptance: rider cannot access unassigned jobs; cannot mark delivered before pickup; proof conflicts route to dispute; no address in analytics payload.

### WF15 | Cancellation, returns, refunds and substitution (S11/S16)
- Customer cancels before fulfilment according to published terms; after dispatch use support and transparent actual fee rules. Shop verifies return eligibility (sealed/nonperishable where applicable, damaged/wrong/expired handled under policy and law). No blanket waiver of consumer rights. Request includes order/item/issue, optional evidence.
- States: REQUESTED → REVIEW → APPROVED/REJECTED → PICKUP_IF_NEEDED → RECEIVED → REFUND_PENDING → REFUNDED/CLOSED; rejection includes reason/appeal. Refund status independent; partial refunds itemised and cannot exceed amount paid. Substitution requires fresh explicit acceptance.
- Console: returns aging, responsibility, approval, seller confirmation, refund reference, dispute/grievance. Acceptance: duplicate refund blocked; ledger balanced; proof of return; customer informed; refund failure remains open not marked completed.

### WF16 | Payments, invoices and settlement
- R1 default: direct seller/vet payment, platform delivery/membership fees separately documented. Display payable parties, payment methods, actual fee split and receipts. Cash collection only with documented reconciliation and insurance/safety policy. No wallet or escrow without approved legal model.
- Optional gateway behind feature flag: create order server-side, use hosted checkout, verify signed webhook and provider status; never trust browser success. States UNPAID → PENDING → PAID/FAILED/EXPIRED; PAID → PARTIAL_REFUND/REFUNDED; reconciliation DISPUTED independent. Match amount, currency and provider ID; replay deduplication; retry/backoff and dead-letter.
- Console: daily ledger, seller/vet/direct-payment evidence, platform invoice, refunds, settlement report, mismatch queue. Finance approves adjustments with audit. No card secrets stored.
- Acceptance: mismatched payment quarantined, webhook replay harmless, checkout return without webhook remains pending, refund not marked until verified, per-order ledger sums reconcile. CA approves GST/e-commerce invoicing and applicable collection/reporting before enabling.

### WF17 | Membership and delivery credits (S17; R1.1)
- Display transparent ₹149/month pilot offer only when enabled, exact term, ₹30 delivery credit rules, limits, expiry, excluded services, cancellation and renewal terms. No clinical discount promises. User explicitly accepts; activate only verified payment. Manual renewal default, no auto mandate until approved.
- States: OFFERED → PENDING_PAYMENT → ACTIVE → EXPIRED/CANCELLED; refund/dispute separate. Credit ledger grants once per period, applies against eligible delivery fee only, cannot cash out, restores per refund policy. No double redemption across simultaneous carts.
- Console: active subscriptions, renewal dates, churn, credit grants/redemptions, contribution, disputes. Acceptance: expired plan no benefit; duplicate webhook no second grant; terms version saved; disable feature without invalidating existing obligations.

### WF18 | Reorder and scheduled essentials (S16; R1.1)
- Parent selects prior item/order, generates fresh cart using current products/stock/price, confirms current address and delivery. Optional reminder cadence; never purchase automatically without approved mandate and clear explicit consent. Missing SKU suggests options, no substitution without approval.
- Console: reorder count, repeat intervals, reminder opt-outs, failed stock; aggregate cohort only. Acceptance: old prices not reused; archived variant blocked; snooze/cancel reminders; duplicate action creates one draft.

### WF19 | Support, complaint and grievance (S18)
- Customer selects order/appointment/account/general, describes issue, optional attachment, chooses preferred contact. Show ticket ID, response window during published hours, responsible party. Safety red flags (bite/suspected rabies, seizure, collapse, severe distress) show urgent vet/human medical referral and no routine workflow promise; operator must not give treatment instructions.
- States OPEN → ASSIGNED → WAITING_CUSTOMER/PARTNER → RESOLVED → CLOSED; reopen available under policy. Critical incident immediately escalates to authorised lead, restricts sensitive content. Complaint escalation contact published before launch.
- Console: unified ticket queue, category, severity, age, assignee, notes, external referral, resolution and customer update. Acceptance: attachments scanned and scoped; no sensitive details in alerts; overdue tickets surfaced; no ticket deletion to hide complaints.

### WF20 | Community animal and rabies safety (S19)
- Visitor sees verified public veterinary/animal welfare contacts and non-clinical safety guidance. Suspected rabies, aggressive animal, bite exposure or severe illness: keep people away, do not touch/transport/force feed, contact authorised veterinary/animal control services; bitten/saliva exposure to broken skin or mucosa: urgent human medical assessment, wound washing with soap and running water for 15 minutes where applicable. Never dispatch ordinary rider or untrained volunteer.
- Record only contact/request information necessary for referral with consent; no public animal case location, diagnosis, or rescue promise. No research enrolment through routine care.
- Console: incident severity, referral acknowledgement, status and restricted notes, no case closure by assumption. Acceptance: safety notice prominent, emergency request cannot masquerade as booking, contact list verified and dated, after-hours alternatives documented before launch.

### WF21 | Notifications, communication and preferences
- Transactional booking/order updates and consented optional reminders via configured SMS/WhatsApp/email provider. Confirm identity before disclosing private details. Use templated messages in preferred language; no clinical records or full address in unprotected message. Include deep link with short-lived authenticated access, not open public records.
- States QUEUED → SENT → DELIVERED/FAILED/UNKNOWN; retries capped and deduped; provider failure visible to ops, manual callback logged. No marketing without separate opt-in; unsubscribe honoured.
- Console: template versions, channel status, retries, consent, delivery logs, manual outreach. Acceptance: opted-out users no marketing; event duplicate sends once; contact change requires verification; sensitive payload redacted.

### WF22 | Public partner interest and lead follow-up (S22)
- Collect partner type, business name, locality, contact, permission to contact; no sensitive credentials on public lead form. Operator qualifies and sends secure onboarding invite. Lead states NEW → CONTACTED → QUALIFIED → ONBOARDING/CLOSED; reason code and follow-up owner.
- Console: lead pipeline, source, duplicate matching, conversion, consent. Acceptance: spam throttled; leads never automatically publish; consent removal stops outreach.

### WF23 | Chiti Console operations and configuration
- Staff authenticates with existing identity system or approved federation; choose project tenant. Overview shows queues, money reconciliation, fulfilment SLA and incidents. Create/approve partner, configure zone, hours, prices, catalogue, policy, message templates and feature flags through scoped APIs. No direct production DB edits for routine work.
- Configuration DRAFT → APPROVED → PUBLISHED → SUPERSEDED; immediate safety pause is audited. Existing quotes/appointments preserve agreed terms; changes prospective. Publish requires readiness checks and permissions. Sensitive exports time-limited, reason and scope required.
- Console: all changes show actor, reason, timestamp, resource version and correlation ID. Acceptance: staff roles tested, cross-tenant denied, publish preview and rollback, secrets never displayed, no clinical override.

### WF24 | Privacy requests, security and audit
- Parent requests copy/correction/deletion or consent withdrawal via authenticated account/support. Verify identity; review legal retention, disputes and vet/seller record obligations; delete/anonymise eligible data and explain retained data. Restrict access during review where appropriate. Owner-upload deletion does not silently remove issued clinical records.
- Incident workflow: detect → contain → assess → notify as legally required → remediate → review. Revoke compromised sessions, preserve evidence, restrict exports, audit access and test recovery. Retention matrix and legal deadlines require specialist approval before launch.
- Console: privacy request SLA, restricted incident log, exports and approval, access review. Acceptance: signed links expire; object storage private; no public IDs grant access; deletion propagates to eligible derived stores and respects backup policy.

### WF25 | Daily reconciliation and operational close
- Operator reviews unresolved bookings, unfulfilled orders, delivery exceptions, support, reminder failures and incidents; finance matches platform fees, seller/vet direct-payment evidence, cash, invoices and refunds. Record discrepancies and responsible owner. Do not count facilitated GMV as platform revenue.
- Daily snapshot, weekly partner review and monthly P&L; reconcile actual contribution margin, repeat purchase, staff workload and zones. Do not roll over unresolved financial discrepancies without owner and due date.
- Console: open/closed day, ledger variance, order/payment mismatch, settlements, ageing, signed review. Acceptance: duplicate close blocked; reopen with reason; exports reconcile to event/ledger data; report excludes test data.

## 06 | Cross-cutting business rules and state authority

| ID | Rule |
|---|---|
| BR01 | All care decisions, prescriptions and fees remain with registered vet. Platform only coordinates. |
| BR02 | Dhanbad-only service; address and capacity checked server-side before confirmed fulfilment. |
| BR03 | Request is not a booking/order confirmation. Only assigned partner or authorised ops can record explicit acceptance. |
| BR04 | Signed partner agreement and verified credentials precede publication; expiry/suspension blocks new work. |
| BR05 | Stock and price snapshots are immutable after acceptance; requote requires explicit acceptance. |
| BR06 | Money stored as integer paise; currency INR; tax/fee breakdown and seller identity visible. |
| BR07 | Payment, order, appointment, fulfilment and refund state machines independent; validated transition endpoints only. |
| BR08 | Every mutating request uses scoped auth and idempotency; transactional outbox for side effects. |
| BR09 | No health data in event analytics, logs, marketing or unprotected notices; consent and owner/assignment checks. |
| BR10 | No untrained animal handling, emergency transport or medicine delivery; safety escalation supersedes routine workflow. |
| BR11 | All prices, slots, hours, policies, contact details, credits and availability are configurable, versioned and truthful. |
| BR12 | Never collect real customer data in prototype; test tenant isolated. |
| BR13 | Clinical records immutable when issued; signed amendment with authorship and audit. |
| BR14 | All refund/cash/credit adjustments ledgered; no duplicate or negative balances; seller vs platform amounts separate. |
| BR15 | User consent withdrawal stops optional processing; statutory retention handled by approved policy. |
| BR16 | Public admin endpoints absent; Console through authenticated service boundary; role changes audited. |
| BR17 | No existing Chiti Console API shape is assumed; contracts below are proposed until repository audit. |
| BR18 | Membership off until repeat economics validated; no default recurring debit. |

## 07 | Data model and source-of-truth ownership

Use UUIDs or equivalent opaque IDs, tenantId, createdAt/updatedAt, version and soft archival where applicable. Store UTC timestamps; present IST. Encrypt sensitive data at rest/in transit, private object storage, scoped signed downloads. Avoid copying full medical data into Console analytics.

| Entity | Key fields / relationships | Authoritative owner |
|---|---|---|
| Tenant / User / RoleAssignment | projectId, auth subject, contact verification, role, scope, status | Identity/backend |
| Consent | userId, purpose, policyVersion, grantedAt, revokedAt, channel | Consent service |
| Household / Address | ownerId, locality, pin, landmark, optional coordinates, zoneDecision | Parent + ops coverage |
| Pet | householdId, species, name, estimatedDOB, source, archive state | Parent |
| VetPartner / VetCredential | registration, authority, validity, evidence, status, publish consent | Vet + verifier |
| Service / Slot / Zone | partnerId, type, feePaise, hours, capacity, service polygon/radius, version | Vet/ops config |
| Appointment / Offer | petId, vetId, serviceId, time, fee snapshot, consent, state, expiry | Booking service |
| ClinicalRecord / Amendment | petId, vetId, source, signed artifact, version, due date, access scope | Issuing vet |
| Reminder / Notification | ownerId, eventId, templateVersion, dueAt, channel, dedupeKey, status | Worker |
| ShopPartner / SKU / Stock | sellerId, category, pack, MRP, price, quantity/availability, lastVerified | Shop/catalogue |
| Cart / Quote / QuoteLine | owner/session, seller, address decision, price snapshots, tax/fee, expiry | Commerce backend |
| Order / OrderLine | quoteId, seller, owner, state, acceptedAt, immutable item totals | Order service |
| Delivery / Assignment | orderId, riderId, window, status, proofRef, failure reason | Fulfilment service |
| Payment / Invoice / LedgerEntry | payableParty, providerRef, amountPaise, currency, state, direction, correlationId | Finance/payment backend |
| Return / Refund | itemId, reason, eligibility, approval, amount, provider status | Support/finance |
| Membership / CreditEntry | ownerId, period, termsVersion, status, grant/use/refund, balance | Membership service |
| Ticket / Incident / PrivacyRequest | ownerId, referenceId, severity, scope, assignee, SLA, resolution | Support/privacy lead |
| PartnerLead / ConfigVersion | type, source, consent; config key, version, approval | Ops/Console |
| AuditEvent / Outbox / Inbox | eventId, schemaVersion, actorId/role, resourceId, action, time, correlation, redacted delta | Backend append-only |

Invariants: unique verified contact per auth identity per policy; pets belong to exactly one active household; record linked to issuing vet; order single seller; quotes cannot be used twice; inventory nonnegative where tracked; credits nonnegative; refund <= verified paid amount; no transition without valid previous state/version; audit event and business write committed atomically; idempotency scope includes actor, action and request key.

## 08 | Proposed API and Chiti Console integration

**Architecture:** Public responsive Next.js/TypeScript app → application API → PostgreSQL transactional store, private file storage and outbox workers. Chiti Console is privileged control plane through an authenticated adapter/BFF. Use existing Chiti identity, design tokens, telemetry and deployment conventions only after inspection; do not create a second admin product. Avoid giving Console direct DB credentials or allowing browser to call privileged APIs. Partner workflow may start as ops-assisted, then restricted partner portal/invite links; no partner admin access by default.

| API group (proposed /v1) | Operations | Auth / guard |
|---|---|---|
| /public/config, /zones/check | Read published config, evaluate locality/address | Public; throttled; no raw address analytics |
| /auth/challenge, /auth/verify, /session | OTP, verify, revoke | Rate limits; session security |
| /me, /pets, /addresses, /consents | Owner CRUD, archive, consent | Owner scoped |
| /vets, /services, /availability | Published provider services and request windows | Public read; verified publish only |
| /appointments, /appointments/{id}/actions | Request, confirm, offer, cancel, complete | Owner/assigned vet/ops by action |
| /records, /records/{id}/amendments | List permitted records, issue, amend, signed file | Vet/owner scoped; no broad exports |
| /catalogue, /cart, /quotes | Public listings, cart and server quote | Public read; session/owner writes |
| /orders, /orders/{id}/actions | Submit, accept, requote, cancel, pack | Owner/shop/ops by action |
| /deliveries/{id}/actions | Assign, pickup, handoff, fail | Ops/assigned rider |
| /payments, /webhooks/{provider}, /refunds | Hosted checkout, signed webhook, verified refund | Server/finance; provider signature |
| /memberships, /credits, /reminders | Plan, ledger, preferences | Owner/worker; flag guarded |
| /tickets, /partner-leads, /privacy-requests | Submit, scope, triage | Public lead throttled; otherwise scoped |
| /admin/{resource}, /admin/metrics, /admin/audit | Partner/config approvals, queues, reports | Console service + staff RBAC/MFA |

Contract: JSON, versioned, ISO 8601 UTC, explicit pagination/cursors, requestId and correlationId. Response success contains resourceId, state, version; error envelope code, safeMessage, fieldErrors, requestId. Use HTTP 400/401/403/404/409/422/429/503 appropriately. Mutations accept Idempotency-Key and expectedVersion; 409 on version conflict with safe reload instructions. Use CSRF protection for cookie sessions, same-origin or restricted CORS, secure cookies, schema validation and rate limits. Webhooks use raw-body signature, time tolerance if provider supports, durable inbox and asynchronous reconciliation.

Example event envelope (illustrative, not an existing Console contract): { eventId, schemaVersion: 1, tenantId, type: 'order.confirmed', occurredAt, resourceType: 'order', resourceId, resourceVersion, actorRole, correlationId, payload: { state, sellerId, amountPaise } }. No name, phone, address, symptoms, diagnosis or document URLs. Event ingestion verifies service identity, dedupes eventId, rejects unsupported versions, handles out-of-order by resourceVersion, retries with backoff, dead-letter alerts and replay after review. Console dashboard eventually consistent; action endpoints return authoritative current state.

| Event family | Examples | Console destination |
|---|---|---|
| Coverage / identity | zone.checked, account.verified, consent.changed | Funnel / governance |
| Partner / catalogue | partner.approved, partner.suspended, sku.updated | Partner and catalogue queues |
| Appointment | appointment.requested, offered, confirmed, cancelled, completed | Booking workbench |
| Clinical | record.issued, record.amended, reminder.due | Restricted status only |
| Order / dispatch | order.requested, confirmed, requoted, delivery.assigned, delivered, failed | Commerce and dispatch board |
| Payment / finance | payment.verified, payment.mismatch, refund.completed, settlement.closed | Finance reconciliation |
| Membership / support | membership.activated, credit.redeemed, ticket.opened, incident.escalated | Membership and support |
| Configuration / audit | config.published, access.denied, privacy.requested, export.generated | Governance and alerts |

## 09 | Chiti Console module specification

| Module | Key views and actions | Alerts / controls |
|---|---|---|
| Project overview | Today/7d/30d requests, confirmed bookings, orders, delivery rate, revenue/GMV split, outstanding balances, incidents | Data freshness, test vs production, urgent queue |
| Customers and pets | Search masked contact, owner profile metadata, consent, permitted support actions | Duplicate/consent request, no medical dump |
| Vet partners | Lead, credentials, approval, slots, booking queue, follow-up status | Expiry, suspended vet, overdue request |
| Shop and catalogue | Seller agreements, SKUs, price/stock version, product approval | Stale inventory, prohibited SKU, out-of-stock |
| Orders & fulfilment | Kanban/status filters, order detail, assignment, exception, proof | Ageing, failed delivery, duplicate requests |
| Finance | Ledger, platform fees vs partner payments, refund approval, settlements and close | Mismatch, failed webhook, cash discrepancy |
| Membership | Feature flag, plan terms, active/expired, credit ledger | Credit anomaly, opt-outs, churn |
| Support & safety | Tickets, SLA, severity, referrals, restricted incident management | Critical safety and privacy immediate escalation |
| Growth | Aggregated funnel, repeat order rate, CAC, locality coverage | No health/PII analytics; consent-aware |
| Settings / content | Zones, hours, partner visibility, prices, policies, templates, flags | Versioning, approvals, rollback |
| Governance | Role assignments, audit, exports, privacy requests, backup/health status | MFA, suspicious access, export audit |

Operations dashboard: explicit definitions: GMV = accepted seller product value for delivered orders net of returns; revenue = earned platform fees/membership less refunds; contribution = revenue minus per-order delivery/transaction and benefit costs; margin = contribution/revenue (if nonzero); on-time = delivered within confirmed window / delivered with valid window; conversion = confirmed requests / eligible submitted requests; repeat = households with >=2 delivered orders / households with >=1 in period/cohort. Display source timestamp, filters, currency and exclusions. Failed jobs, delayed outbox, DB backup failure and unavailable provider alert operational owner. No unverified KPIs labelled real-time.

## 10 | Financial model and operational unit economics

Prior plan assumptions, not supplier quotations: ₹700 basket, 8% eligible retail fee, ₹59 scheduled delivery, ₹45 variable delivery/transaction cost, ₹149 membership with ₹30 benefit provision, ₹10,000 monthly fixed costs. No clinic commission. Priority delivery and actual taxes/returns not included. Founder labour, salary, tax and initial capital recovery excluded unless stated. Model must be replaced with signed rates and actual expenses.

| Setup item | INR |
|---|---:|
| Registration/legal consultation/agreements | 6,000 |
| Branding and print | 2,500 |
| Website/domain/setup | 2,000 |
| Delivery bags/materials | 2,000 |
| Launch ads | 5,000 |
| Insurance/legal contingency provision | 5,000 |
| Working capital | 6,000 |
| Total setup | 28,500 |
| Three months fixed operations (10,000/month) | 30,000 |
| Total recommended pilot capital | 58,500 |

Monthly fixed breakdown: marketing ₹4,000; hosting/software ₹1,000; phone ₹500; accounting/admin ₹1,500; travel ₹2,000; miscellaneous ₹1,000. These do not include salary, inventory, rent, tax, equipment replacement or additional staff.

| Case | Orders | Members | GMV | Platform revenue | Variable + fixed | Surplus |
|---|---:|---:|---:|---:|---:|---:|
| Slow | 60 | 15 | 42,000 | 9,135 | 13,150 | -4,015 |
| Base | 120 | 40 | 84,000 | 19,760 | 16,600 | 3,160 |
| Strong | 250 | 100 | 175,000 | 43,650 | 24,250 | 19,400 |
| Year 1 aspiration | 600 | 300 | 420,000 | 113,700 | 71,000* | 42,700 |

*Expanded fixed cost ₹35,000 for aspiration case. All amounts INR. Formula: order contribution = basket × commission + delivery fee − variable cost = ₹70; membership contribution = ₹119. Monthly surplus = orders × 70 + members × 119 − fixed − founder salary. With no membership, break-even is 143 orders/month; with 40 members, 75 orders; with 100 members, 0 orders (mathematical assumption, not a demand prediction). Without shop commission contribution falls to ₹14 and no-member break-even rises to 715 orders. With ₹25k founder salary, 40 members require 432 orders; with 100 members require 330 orders. At scale add actual staff/cost increments. Membership feature OFF initially: base 120 orders alone loses ₹1,600/month. Track fee negotiation, actual basket, returns, failed delivery, credits, taxes and founder hours before price changes.

## 11 | Legal, safety, privacy and operational readiness

This specification is not legal/medical advice. Before operating, local CA/lawyer and qualified veterinarians must confirm applicable Dhanbad municipal trade licence, business registration, Shops and Establishments, GST/e-commerce obligations, seller-of-record/invoicing, Consumer Protection (E-commerce) Rules, packaged product/MRP requirements, data protection and grievance policy, insurance and veterinary professional ethics. Confirm latest rules and actual entity details independently; no approvals inferred. Verify veterinary registration and government employee private practice eligibility. No medical fee referral commission. No retail drugs or vaccines without appropriate licences and approved workflow.

| Readiness item | Evidence / release owner |
|---|---|
| Entity + licences + CA tax review | Written determination, registrations, invoice model / Founder |
| Vet agreement + credentials | Verification, private-practice eligibility, fees, hours, referral plan / Founder + vet |
| Shop agreement | Seller identity, rate, inventory, returns, authenticity, expiry, invoice / Founder + shop |
| Delivery partner | Verified identity, safety/no animal handling, insurance, charges, proof procedure / Ops |
| Service zones and hours | Tested eligible addresses, off-hours messaging, capacity / Ops |
| Human/animal safety | Vet-approved escalation SOP, public contacts verified, no emergency claims / Vet + ops |
| Privacy and terms | Data map, consent, retention, grievance, deletion and incident procedure / Legal |
| Payment and finance | Direct payment split, receipts, reconciliation, refund policy; gateway disabled until ready / CA |
| Technology | Domain, staging, auth, TLS, backups, monitoring, security test, accessibility / Engineering |
| Public content | Real partner consent, actual contact details, approved policies, Hindi review / Founder |
| Pilot operations | 20 interviews, 10 initial customers, dry-run orders and booking, backup vet referral / Ops |

Safety SOP: staff never approach suspected rabid/aggressive animals; advise separation and qualified assistance; human exposure escalates immediately to medical professionals. No emergency chat queue or self-diagnosis. If service unavailable, say so and display verified alternative contacts. Clinical questions only routed to authorised vet. Avoid promises based on videos or chatbot. Report safety incidents without exposing identifiable health information to marketing.

## 12 | Nonfunctional requirements and QA matrix

Performance targets (proposed, validate on affordable Android and 4G): mobile LCP <=2.5s at 75th percentile when enough field data; INP <=200ms; CLS <=0.1; API p95 <500ms for ordinary reads under pilot load; measure rather than claim. Image compression, responsive sizes, lazy-load below fold, cache public content only, authenticated responses no-store. Offline read-only shell may show last-known data clearly marked stale; offline commits queue drafts only, revalidate before submit. Target 99.5% pilot monthly availability excluding disclosed maintenance; operational contact fallback; proposed RPO 24h/RTO 8h subject to cost and test. Use automated daily backups and restore drill; monitoring, alert owner and runbook. No real health data in staging.

| Test ID | Scenario / expected outcome |
|---|---|
| QA01 | Mobile 320/360/390, tablet 768, desktop 1280/1440: no overflow, focus visible, CTA accessible, keyboard/reader labels |
| QA02 | Guest outside zone cannot submit delivery; clinic request allowed only per config; geolocation denial manual fallback |
| QA03 | OTP throttled, expired/replayed code denied, session revoked; user A cannot access user B records/orders |
| QA04 | Draft vet hidden; suspended/expired partner not bookable; fee version preserved for confirmed visit |
| QA05 | Concurrent slot confirmation one winner; duplicate booking idempotent; alternative accept/expire and cancellation release slot |
| QA06 | Owner cannot edit issued record; unrelated vet denied; signed file expires; reminder deduped and revoked consent stops optional notices |
| QA07 | SKU changes price/stock after cart; fresh quote required; out-of-stock, max quantity, unavailable delivery blocked |
| QA08 | Duplicate checkout one order; substitution requires consent; quote expiry and negative amount blocked |
| QA09 | Rider only assigned order; cannot deliver before pickup; failed delivery reattempt/return with documented fee |
| QA10 | Payment provider failure/mismatch/replay; no false paid; partial refund cap; cash discrepancy flagged |
| QA11 | Membership flag OFF hides enrolment; credit expiry/duplicate event/parallel redemption safe; no auto-renew |
| QA12 | Safety help immediately displays appropriate referral; no emergency guarantee, no ordinary dispatch |
| QA13 | Console privilege/tenant boundary, config publish and rollback, staff MFA, audit immutability, no PII in events |
| QA14 | Outbox provider unavailable, retries, dead-letter/replay deduplication, dashboard stale indicator |
| QA15 | Privacy export/delete/correct, legal hold, opt-outs, logs redacted, backup restore drill |
| QA16 | E2E happy path: household→pet→booking→vet confirms→record/reminder; shop order→fulfilment→receipt→return→daily close |
| QA17 | Shop/ops/provider outages, offline, session expiry, invalid inputs, error retry and accessible announcement |
| QA18 | Verify policies, real contact details, actual prices, Hindi copy, consent and invoice before public deployment |

## 13 | Implementation sequencing and definition of done

| Milestone | Work | Exit criteria |
|---|---|---|
| M0 (week 1) | Confirm partner terms and legal checks; audit Chiti Console repo, auth, DS, API, env, event conventions; interviews | Signed or documented blockers, launch configuration owner, technical integration ADR |
| M1 (week 2) | Public responsive shell, coverage, catalogue, partner profiles, help/legal; demo mode | Responsive and accessibility tests, verified copy not fictional |
| M2 (weeks 3–4) | Auth, household/pets, appointment requests, Console queue and audit | QA02–06, partner acceptance dry run, no clinical override |
| M3 (weeks 4–5) | Cart, quote, orders, shop handling, dispatch, direct payment receipts, Console operations | QA07–10, ten dry-run orders, finance reconciliation |
| M4 (weeks 5–6) | Health card, reminders, support, privacy, reports, monitoring and backup | QA12–18, safety and data review, pilot release checklist |
| M5 (month 2–3) | Measure actual demand and costs; membership/reorder only when approved | Positive contribution, partner capacity, terms and payment verified |

Definition of done per feature: requirement ID and design state implemented; server auth/validation/transition/idempotency; migration with rollback; audit and Console event; unit/integration/E2E tests; responsive and accessibility review; privacy/security review; documented config and runbook; feature flag; no unresolved critical bugs; partner signoff for operational change. Release staging → internal dry-run → limited invite → public launch only after launch blockers closed. Rollback via flags/config versions and safe DB migrations; never erase transactions. Founder owns go/no-go.

## 14 | Founder checklist, change control and open decisions

- [ ] Vet: name, registration, practice status, clinic address, hours, service list, fees, backup referral, signed agreement.
- [ ] Shop: name/address, seller-of-record documents, actual SKU/margins, price/stock update process, return terms, settlement.
- [ ] Coverage: exact shop coordinates, 3 km road radius feasibility, actual delivery quote, sample addresses, hours and capacity.
- [ ] Business: legal operating entity, taxes, receipts, licence review, insurance, grievance contact, support number and domain.
- [ ] Console: repo/branch, project key, actual auth/roles, event transport and schema, storage, admin route mapping, design tokens, staging access.
- [ ] Customer: 20 interviews, first 10 families, consented feedback, pricing validation, willingness to pay.
- [ ] Safety: vet-approved escalation language, verified local contacts, staff training, no animal handling by delivery staff.
- [ ] Release: real content, payment mode, privacy terms, access control, backups, incident owner, QA signoff and rollback.

Change log format: version/date, requester, decision ID, rationale, alternatives, impact on workflows/screens/data/API/Console/QA/cost, owner, approval, implementation status. Unapproved changes remain proposals. Critical safety/availability may be paused immediately with retrospective review. Review weekly during pilot; reconcile operational learning into document before next sprint.

**Known limits:** No signed agreements, actual partner details, validated local demand, exact Console source code, actual delivery costs, legal opinion, deployment credentials or live integration were provided. All are explicitly unresolved. Website prototype uses sample content and local demo state only; it must not be used for real bookings, payments, care records or health advice. The prototype illustrates selected R1 journeys, not all 25 workflows. This document is the proposed product baseline, not a substitute for technical inspection or regulatory approval.

## 15 | Change notes — 2026-12-16 addenda (site phases 7–11)

Format per §14 change-control: version/date, requester, decision ID, rationale, alternatives, impact, owner, approval, implementation status. Approval: site execution approved by founder via "proceed" (2026-12-16).

- **v7.1 / 2026-12-16 · Community QR identity · decision ID ADR-0004 · requester: founder.** Rationale: community animals need consented, non-sensitive public profiles with a report/abuse path. Alternatives considered: full public pet registry (rejected — privacy risk), printed phone numbers on tags (rejected — no consent model). Impact: new workflows (tag issuance, scan page, report flow) — adds `qrTags`/`qrReports` data, `/community-care/qr*` screens, `POST /api/qr/tags` + `POST /api/qr/[code]/report` APIs, `communityQr` flag (on); QA includes a publicProfile whitelist regression test; no Console impact; negligible cost. Owner: site. Approval: accepted. Implementation status: **shipped** (pilot ops console without RBAC — roles deferred to partner portal).
- **v7.2 / 2026-12-16 · Multi-species policy · decision ID ADR-0005 · requester: founder.** Rationale: demand signal for rabbit/birds/fish/goat/cow/buffalo without verified partners. Alternatives: listing species now (rejected — fake services), ignoring demand (rejected — no learning). Impact: `/care` species switcher with coming-next panels + species waitlist leads (`leads` collection, `kind=species`); no new flags; safety notes mandatory per coming species (config invariant tested); screens/API impact small; owner: site; approval: accepted; implementation status: **shipped** as waitlist-only — promotion to `live` requires verified partners per species.
- **v7.3 / 2026-12-16 · Referral programme slot · decision ID ADR-0005b · requester: founder.** Rationale: capture referral demand without mechanics. Impact: `referralProgram` flag added, **remains false**; dashboard slot renders only when flipped; no data/API impact. Approval: accepted. Implementation status: **code present, flag off** (flip = proposal until reward mechanics approved).
- **v7.4 / 2026-12-16 · Bilingual microcopy (en/hi) · decision ID ADR-0005c · requester: founder.** Rationale: Hindi-friendly option for Dhanbad users. Scope: microcopy + short titles (nav, CTAs, chips, safety, footer) via `src/config/strings.ts`; long-form body copy remains English (full translation = proposal). Impact: header toggle, `localStorage dpc_lang`, `<html lang>` sync; owner: site; status: **shipped** (opt-in toggle).
- **v7.5 / 2026-12-16 · Any pet species + demo video mode + honest service catalog · decision ID ADR-0006 · requester: founder.** Rationale: Dhanbad households keep rabbits/goats/cow/buffalo/birds/fish; owners want remote triage; services were scattered with no single status source. Impact: `PetRecord.type` = free-form species string (dog/cat quick picks + required "Other" free text; unknown species **never blocked** — auto `species_request` lead for admin review + pet-detail CTA "Request service for this pet type"); booking mode `video` behind flag `videoConsultation` (**ON, demo only**) with Dhanbad-only coverage check, requested/confirmed demo panel + join-link **placeholder** on appointment detail, fixed safety copy "Vet-led video consultation for initial assessment/triage; veterinarian is responsible for medical advice. Not for emergencies.", no SDK/recording/prescribing; services SOT `src/config/services.ts` with `active|coming_soon|requestable` — coming/on-request entries show **no prices, no slots**, waitlist leads `kind: service`; new lead kinds `species_request`/`service`; flags `anyPetSpecies` (ON); screens: add-pet wizard, booking wizard, appointment detail, `/services` (new), nav; APIs: `POST /api/pets` (auto-lead), `GET /api/leads` (signed-in admin review, no RBAC yet); alternatives: keep dog/cat only (rejected — excludes most households), real video SDK now (rejected — no provider/consent/legal review), fake prices for coming services (rejected — no-fake-data guardrail). Owner: site. Approval: accepted. Implementation status: **shipped as demo/waitlist** — **telemedicine production gate: legal/regulatory review (Jharkhand), clinical triage-scope sign-off, consent + recording policy, provider selection, and an ADR superseding ADR 0006 D2 are all required before any real video session; per-species service coverage still waitlist-first per ADR 0005.**
