# JustVanIt — Backend API Requirements

This document lists every backend API the current frontend needs, derived directly from
what's been built (pages, components).

**Status legend**
- ✅ **Confirmed** — exact request/response shape was given by the backend team and is
  already implemented in `src/lib/api/`.
- ⚠️ **Assumed** — the frontend is built and functional against a reasonable guess at the
  shape (conventional field names). Needs backend confirmation; frontend code may need
  small adjustments once the real contract lands.
- 🆕 **Not yet started** — implied by the UI but no frontend API-calling code exists yet
  (still using local component state / hardcoded arrays).

## Conventions

- **Response envelope** ✅ — every endpoint returns:
  ```json
  { "isSuccess": true, "message": "string", "responseCode": "string", "data": { } }
  ```
  The frontend client (`src/lib/api/client.ts`) unwraps `data` automatically and treats
  `isSuccess: false` as a failure even on an HTTP 200.
- **Auth** — bearer token in `Authorization: Bearer <token>`, attached automatically once
  a token is stored (`src/lib/auth/session.ts`). Token is set on sign-in/sign-up and
  cleared on any 401.
- **File uploads** — multipart/form-data, needed for: partner registration (insurance
  doc), quote media evidence, support ticket attachments, and moving-request media
  galleries.
- **Pagination** — list endpoints below generally need `page`/`pageSize` (or cursor)
  params and a paginated envelope; several screens (Moving Request, Moving Management,
  Earnings transactions, Support tickets) have working "Rows per page" / "Previous /
  Next" UI already, currently backed by static arrays.
- **Search** — several list screens have a live search box scoped to the current tab
  (Moving Request, Moving Management, Earnings transactions, Support tickets). Needs a
  `q` query param on those list endpoints, or client-side filtering if the dataset is
  always small.

---

## 1. Authentication

Source: `src/lib/api/auth.ts`. `signUp`/`SignUpPayload` is ✅ confirmed; the rest are
⚠️ assumed (conventional camelCase, not yet confirmed).

| Method | Path | Status | Purpose |
|---|---|---|---|
| POST | `/api/auth/user/sign-up` | ✅ | Register a new user. Body: `{ firstName, lastName, email, phoneNumber, password, confirmPassword }`. Returns `{ token, user }`. |
| POST | `/api/auth/guest-user/sign-up-completion` | ⚠️ | Convert a guest (post-guest-quote) into a full account. Assumed body: sign-up fields + `guestToken`. |
| PUT | `/api/auth/user/verify-account` | ⚠️ | Verify account via OTP. Assumed body: `{ email, otp }`. |
| PUT | `/api/auth/user/regenerate-otp` | ⚠️ | Reissue OTP. Assumed body: `{ email }`. |
| POST | `/api/auth/sign-in` | ⚠️ | Login. Assumed body: `{ email, password }` → `{ token, user }`. Used by `LoginForm.tsx`. |
| POST | `/api/auth/me` | ⚠️ | Get current user. Called on app load if a token exists, to populate `AuthContext`. |
| POST | `/api/auth/init-password-reset` | ⚠️ | Start forgot-password flow. Assumed body: `{ email }`. |
| POST | `/api/auth/reset-password` | ⚠️ | Complete password reset. Assumed body: `{ email, otp, newPassword, confirmNewPassword }`. |
| — | ~~`/api/auth/resend-verification-token`~~ | — | Shown as deprecated/disabled in the API doc reviewed — not implemented. |

**`AuthUser` shape (⚠️ assumed):** `{ id, firstName, lastName, email, phoneNumber }`

---

## 2. Partner Registration & Onboarding

Source: `src/lib/api/partners.ts`, `PartnerForm.tsx` (public `/become-a-partner/signup`
wizard), and the Account Settings "Complete Account Set Up" wizard.

| Method | Path | Status | Purpose |
|---|---|---|---|
| POST | `/api/partners/register` | 🆕 | Full partner registration. **Multipart** (insurance document upload). Response `data` shape is ✅ confirmed: `{ businessId, companyName, fleetCapabilities: string[], serviceAreaPostCodes: string[] }`. Request shape is 🆕 — not yet wired up; `PartnerForm.tsx` currently collects `businessEmail, companyName, companyRegNo, mediaFileName (insurance doc), movingService, fleetCount, vehiclesInOperation, operationalBounds[], baseHourlyRate, mileageRate, password` plus a 7-day `availability` schedule (start/end time + AM/PM per day) — this is the field set the endpoint needs to accept. |
| GET | `/api/partners/fleet-capabilities/all` | ⚠️ | Lookup list for fleet capability options. Assumed response: `FleetCapability[]` with `{ id, name }`. |

**Note:** the public signup wizard (`PartnerForm.tsx`) and the in-dashboard "Complete
Account Set Up" wizard (bank info → revenue/availability) capture overlapping data
(revenue rates, availability, bank details). Confirm with backend whether these should
hit the same underlying partner-profile endpoints or are genuinely separate.

---

## 3. Quote & Booking (customer-facing)

Source: `src/lib/api/quote.ts`, `QuoteForm.tsx`, `QuoteCompareModal.tsx`,
`PaymentPreview.tsx`.

| Method | Path | Status | Purpose |
|---|---|---|---|
| POST | `/api/quote/user/request` | ✅ | Create a quote schedule for a logged-in user. Body ✅ confirmed: `{ route: { departureAddress, destinationAddress, departureDate }, home: { residenceScaleId, floorLevel, hasMechanicalLiftAccess }, addOns: { eliteServices: [{ eliteServiceId, isSelected }] } }`. |
| POST | `/api/quote/guest-user/request` | ⚠️ | Same as above + assumed `guest: { firstName, lastName, email, phoneNumber }` since there's no account to identify them. |
| POST | `/api/quote/user/media-evidence` | ⚠️ | Upload media for a quote schedule. Multipart. Assumed fields: `quoteScheduleId` + `files[]`. |
| POST | `/api/quote/guest-user/media-evidence` | ⚠️ | Same, guest variant. |
| GET | `/api/quote/elite-services/all` | ⚠️ | Paginated list, `{ id, name, description }[]`. Populates the Elite Services multi-select in step 2. |
| GET | `/api/quote/residence-scales/all` | ⚠️ | Paginated list, `{ id, name, description }[]`. Populates Property Type in step 1. |
| GET | *(missing)* moving items | 🆕 | Household item checklist for step 2 ("Bed Frame", "Bed", "Freezer", "Sitting Room Chairs", "Sofas", "Dinning Table Set", "Kitchen Appliances", "Washing Machine", "House Heater", "Tv", "Others") — currently a hardcoded array in `QuoteForm.tsx`. |
| GET | *(missing)* access options/restraints | 🆕 | Multi-select list ("Lift Available", "Narrow Staircase Access", "Long walking distance to truck", "Restricted moving hours", "Permit required") — hardcoded, and **not currently represented anywhere in the confirmed `route`/`home`/`addOns` request shape** — flag for backend: where does this selection get submitted? |
| GET | *(missing)* special handling requirements | 🆕 | Multi-select ("Fragile items", "Heavy lifting required", "Disassembly & reassembly needed", "Packing service required", "Storage required") — same gap as above, not in the confirmed request shape. |
| GET | *(missing)* moving types | 🆕 | "Residential & Apartment Moving", "Office & Commercial Moving", "Piano & Specialty Moving", "Heavy & Storage Moving" — hardcoded in `QuoteForm.tsx`, reused by `PartnerForm.tsx` for "Select Moving Service". |
| GET | *(missing)* list quotes for a schedule | 🆕 | `QuoteCompareModal.tsx` needs, per quote schedule, the list of partner quotes to compare (company, tagline, rating, reviews, completedMoves, arrival, vehicle, insurance, movers, packingMaterial, price). Currently hardcoded 4-entry mock in `src/lib/quotes.ts`. |
| POST | *(missing)* accept a quote | 🆕 | "Submit" in the compare modal → proceeds to `PaymentPreview`. No API call currently wired. |
| POST | *(missing)* submit contact info & pay | 🆕 | `PaymentPreview.tsx`'s "Proceed to Payment" form (email, phone, first/last name) currently just shows a local success modal (`BookingSuccessModal`) with no backend call. Needs a real endpoint + presumably a payment-provider handoff. |

---

## 4. Tracking (customer-facing)

Source: `TrackingHero.tsx`, `RecoveryFlow.tsx`, `dashboard/track/*.tsx`.

| Method | Path | Status | Purpose |
|---|---|---|---|
| GET/POST | *(missing)* validate tracking number | 🆕 | `TrackingHero.tsx` "Track Now" currently just checks the entered code against a single hardcoded demo code (`JV-88291`) client-side. Needs a real lookup endpoint that either 404s or returns the move. |
| GET | *(missing)* tracking dashboard detail | 🆕 | Powers `/tracking/dashboard/[id]`: status stepper (`ProgressStepper`), move info (`MoveInformationCard`), assigned partner (`MovingPartnerCard`), inventory (`InventoryOverview`), elite services (`EliteServices`), media gallery, escrow status (`EscrowBanner`). All currently static/mock. |
| POST | *(missing)* forgot tracking number | 🆕 | `RecoveryFlow.tsx` — "wrong code" and "email recovery" flows, currently simulated client-side with a hardcoded "recovered" code. |
| POST | *(missing)* submit review/rating | 🆕 | `ReviewFlow.tsx` — customer rates the completed move; feeds the partner-side Review & Rating data (see §9). |
| PUT | *(missing)* mark move as complete (customer-side confirmation) | 🆕 | The "customer confirms completion" step referenced throughout the partner-side copy (Moving Order Accepted / Completed success messages all say "once the customer confirms"). |

---

## 5. Partner Dashboard — Overview

Source: `PartnerOverview.tsx`, `EarningChart.tsx`, `JobRequestCard.tsx`,
`RecentActivity.tsx`, `SetupBanner.tsx`.

| Method | Path | Status | Purpose |
|---|---|---|---|
| GET | *(missing)* overview summary | 🆕 | `{ allEarnings, totalJobs, activeJobs, rating, rankingNo }` + week-over-week % deltas, plus a flag for whether the setup banner should show (bank details / availability / revenue not yet completed). |
| GET | *(missing)* earning activity (monthly series) | 🆕 | Powers the line chart — 12 monthly `{ date, value }` points. Same shape needed on the Earnings page (§8). |
| GET | *(missing)* recent job requests (top N) | 🆕 | Feeds the "Job Request" card list on Overview — same underlying data as §6's list endpoint, just capped/most-recent. |
| GET | *(missing)* recent activity feed | 🆕 | `{ icon/type, title, description, timestamp }[]` — booking confirmed, moving completed, payment disbursed, new review, etc. |

---

## 6. Partner Dashboard — Moving Request

Source: `src/lib/movingRequests.ts` (defines the exact shape needed),
`MovingRequestList.tsx`, `MovingRequestDetail.tsx`.

| Method | Path | Status | Purpose |
|---|---|---|---|
| GET | `/api/partner/requests?status=new\|pending\|declined&q=&page=&pageSize=` | 🆕 | List + tab counts (New Request / Pending Quote / Declined Quote). |
| GET | `/api/partner/requests/{id}` | 🆕 | Detail view: move info, property/floor/logistics, inventory, elite services + special handling, media gallery, payment breakdown, customer info. |
| POST | `/api/partner/requests/{id}/accept` | 🆕 | "Accept Order" / "Accept" (list + detail). |
| POST | `/api/partner/requests/{id}/decline` | 🆕 | "Decline Order" → reason-form modal → this call. Body: `{ reason }`. |
| POST | `/api/partner/requests/{id}/quote` | 🆕 | "Submit Quote" / "Resubmit Quote" (list + detail). Body: `{ amount }`. |

**`MovingRequest` shape needed** (see `src/lib/movingRequests.ts` for the exact TS
type): `trackingId, date, from, to, estimatedPrice, quotedPrice, status, receivedOn,
propertyType, floorLevel, elevator, parking, timeWindow, inventory[], eliteServices[],
specialHandling, mediaCount, customerName, customerPhotoUrl, payment: { estimatedAmount,
resubmittedQuoteAmount, grossQuotedAmount, platformFee, insurancePremium, vat }`.

⚠️ **Payment math flag:** the reference design's "Net Payout" numbers don't arithmetically
match their own line items (e.g. £1,240 − £148.80 − £25 − £25 should be £1,041.20, not
the £1,066.20 shown). The frontend currently computes net payout correctly from the
line items rather than reproducing the inconsistent number — backend should confirm the
authoritative formula (flat 12% platform fee vs. some other calculation).

---

## 7. Partner Dashboard — Moving Management

Source: `src/lib/movingManagement.ts`, `MovingManagementList.tsx`,
`MovingJobDetail.tsx`.

| Method | Path | Status | Purpose |
|---|---|---|---|
| GET | `/api/partner/jobs?status=active\|completed\|cancelled&q=&page=&pageSize=` | 🆕 | List + counts (Total Jobs, Completed Jobs, Active Jobs, Declined & Cancel Jobs, Ratings). |
| GET | `/api/partner/jobs/{id}` | 🆕 | Detail view — same structural shape as Moving Request detail, plus customer contact (email/phone) for active jobs, and review/rating for completed jobs. |
| POST | `/api/partner/jobs/{id}/complete` | 🆕 | "Mark Order Completed". |
| POST | `/api/partner/jobs/{id}/cancel` | 🆕 | "Cancel Order" → confirm dialog → reason-form modal → this call. Body: `{ reason }`. |
| GET | `/api/partner/jobs/{id}/receipt` | 🆕 | "Download Receipts" (completed jobs). Likely returns a file/PDF or a signed URL. |

**`ManagedJob` shape needed:** same core fields as `MovingRequest` plus `customerEmail`,
`customerPhone` (active), `review: { text, rating }` (completed), and a separate
**list-level** `listNetPayout` distinct from the detail page's computed payment
breakdown net payout (the reference design uses different numbers for the two — flag
this the same way as §6's payment math note).

---

## 8. Partner Dashboard — Earnings

Source: `src/lib/transactions.ts`, `EarningsPage.tsx`, `TransactionsTable.tsx`.

| Method | Path | Status | Purpose |
|---|---|---|---|
| GET | *(missing)* earnings summary | 🆕 | `{ allEarnings, totalNetEarning, netPayout, escrowHeld }` + deltas. |
| GET | *(missing)* earning activity (monthly series) | 🆕 | Same chart data as Overview (§5) — confirm whether it's the same endpoint or scoped differently. |
| GET | `/api/partner/transactions?q=&sort=&page=&pageSize=` | 🆕 | "All Transaction" table: `{ jobId, type, amount, status: Successful\|Failed, date }[]`. Sortable by every column (frontend already implements client-side sort; backend should support `sort`/`order` params once data is real). |

---

## 9. Partner Dashboard — Account Settings

Source: `AccountSettings.tsx` and its 4 tabs, plus `src/components/dashboard/partner/account/modals/*`.

| Method | Path | Status | Purpose |
|---|---|---|---|
| GET | *(missing)* full account profile | 🆕 | Populates all 4 tabs on load: company info, operational info, bank info (or "not set" state), availability, revenue structure. |
| PUT | *(missing)* update company profile | 🆕 | "Update Company Profile" modal. Body: `{ registeredCompanyName, companiesHouseRegNo, companiesPhoneNumber }`. |
| PUT | *(missing)* update operational information | 🆕 | "Update Operational Information" modal. Body: `{ movingService, numberOfFleets, vehiclesInOperation, operationalBounds[] }`. |
| POST | *(missing)* add bank account | 🆕 | "Add Pay Out Account" (first-time). Body: `{ bankId/bankName, accountName, sortCode, accountNumber }`. |
| PUT | *(missing)* update bank account | 🆕 | "Edit Pay Out Account" (already has one on file). Same body shape as add. |
| PUT | *(missing)* update availability | 🆕 | 7-day schedule: `{ [day]: { enabled, timeSlots: [{ start, end, period }] } }`. |
| PUT | *(missing)* update revenue structure | 🆕 | `{ baseHourlyRate, mileageRate }`. |
| PUT | *(missing)* change password | 🆕 | `{ currentPassword, newPassword, confirmPassword }` — separate from the auth reset-password flow (§1), this is the logged-in "change my password" action. |
| GET | *(missing)* bank list (lookup) | 🆕 | Populates "Select Bank" dropdown in the bank form. |
| GET | *(missing)* moving-service / vehicle-type / city lookups | 🆕 | Same lookups needed by `PartnerForm.tsx` signup (§2) — should be shared, not duplicated. |

Every one of the mutations above is expected to return enough to show one of the
"X Updated" / "X Added" success confirmations already built (`SuccessModal`), and the
frontend assumes each triggers a confirmation email (copy explicitly says so) — confirm
that's a real side effect, not just UI copy.

---

## 10. Partner Dashboard — Review & Rating

Source: `src/lib/reviews.ts`, `ReviewsPage.tsx`.

| Method | Path | Status | Purpose |
|---|---|---|---|
| GET | *(missing)* rating summary | 🆕 | `{ overallRating, rankingNo, totalReviews }`. |
| GET | *(missing)* performance metrics | 🆕 | `{ professionalism, punctuality, fastResponse }` (each out of 5). |
| GET | *(missing)* top highlight tags | 🆕 | e.g. `["Extremely Careful", "Very Punctual", ...]` — presumably derived server-side from review text/keyword analysis. |
| GET | *(missing)* growth tip | 🆕 | Single dynamic tip string (e.g. "Response Time dropped 12%..."). |
| GET | `/api/partner/reviews?filter=&page=&pageSize=` | 🆕 | Customer review list: `{ customerName, customerPhotoUrl, rating, text }[]`. Has a "Filter" button in the UI with no defined filter options yet — clarify with design. |

---

## 11. Partner Dashboard — Help & Support Centre

Source: `src/lib/supportTickets.ts`, `SupportCentre.tsx`, `TicketConversation.tsx`,
`NewChatPanel.tsx`.

| Method | Path | Status | Purpose |
|---|---|---|---|
| GET | `/api/partner/support/tickets?status=Active\|Resolved` | 🆕 | Ticket list for the main Support Centre page. |
| GET | `/api/partner/support/tickets/{id}` | 🆕 | Full conversation thread: `{ code, title, status, createdAt, messages: [{ author, role, timestamp, text, attachment? }] }`. |
| POST | `/api/partner/support/tickets/{id}/messages` | 🆕 | "Send Response" — text + optional file attachment ("Attach File" button exists in UI, not yet wired to a real file picker/upload). |
| POST | `/api/partner/support/tickets` | 🆕 | "Chat Support" — starts a brand-new ticket/conversation from the empty "Help Desk" state (`NewChatPanel.tsx`). |
| GET | *(missing)* contact info | 🆕 | Currently static (phone/email/address/hours) in `SupportCentre.tsx` — confirm whether this should be dynamic/configurable or stays hardcoded. |

---

## 12. Partner Dashboard — Notifications

Source: `src/lib/notifications.ts`, `NotificationsList.tsx`.

| Method | Path | Status | Purpose |
|---|---|---|---|
| GET | `/api/partner/notifications` | 🆕 | List, grouped (currently just a "New" section) — `{ emoji, title, timeAgo, subEmoji, subtitle, body[] }[]`. |
| PUT | *(missing)* mark notification(s) read | 🆕 | Not built yet, but implied by the "New" label and the "3+" badge on the topbar's truck/requests icon and the bell icon. |
| — | Real-time delivery | 🆕 | Not addressed at all yet — decide push/WebSocket/polling strategy for new notifications and the topbar badge counts. |

---

## 13. Partner Dashboard — Monetization / Badge

No design has been provided for this section yet — the sidebar nav item and a
placeholder "Coming Soon" page exist (`/partner/dashboard/monetization`), but there's
nothing to spec an API against until the design is shared.

---

## 14. Marketing Site

| Method | Path | Status | Purpose |
|---|---|---|---|
| POST | *(missing)* contact form submission | 🆕 | `ContactPanel.tsx` "Send Us a Message" — `{ firstName, lastName, email, phone, subject, message }`. Currently just flips a local `submitted` boolean, no network call. |
| POST | *(missing)* newsletter subscribe | 🆕 | `Footer.tsx` "Subscribe" — single `email` field. Currently `e.preventDefault()` only, no network call. |

---

## Summary of open questions for the backend team

1. **Access options / special handling / moving items** in the quote flow aren't
   represented anywhere in the confirmed `route`/`home`/`addOns` request shape — where do
   these selections get submitted?
2. **Payment/payout math** — the reference design's numbers don't self-check (see §6);
   need the authoritative platform-fee formula.
3. **List vs. detail net payout** on Moving Management use different numbers for the same
   job in the reference design (§7) — confirm which is correct.
4. **Real-time updates** — notification badges and the "3+" moving-requests badge need a
   delivery strategy (poll / WebSocket / push).
5. **Shared lookups** — moving types, vehicle types, cities/operational bounds, and banks
   appear in multiple places (public signup, quote form, account settings) — confirm
   these are single shared endpoints, not duplicated per-feature.
6. **File uploads** — confirm a single generic upload convention (endpoint + max size +
   accepted types) reusable across quote media, partner insurance docs, support
   attachments, and moving-request media galleries, rather than one-off per feature.
