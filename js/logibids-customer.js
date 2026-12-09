(() => {
  "use strict";

  // Mobile Menu Toggle
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.getElementById("navLinks");
  const closeMenu = () => {
    if (!menuButton || !navLinks) return;
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  };

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  // Dynamic Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 7 Modules Documentation Dataset (12 Required Sections + 7-Column Test Case Table Each)
  const modulesData = [
    {
      id: "module-auth",
      code: "MODULE A",
      title: "Authentication Module",
      summary: "Customer signup, multi-method login, OTP verification, forgot/reset password, and session management.",
      overview:
        "Controls customer onboarding, identity verification, account access, credential recovery, and secure session termination across the Logibids Customer Application.",
      businessLogic:
        "New customers register with required contact/profile fields and verify identity via OTP before accessing booking and wallet features. Returning customers log in with supported credentials, can recover access through Forgot Password + OTP/reset flow, and have sessions invalidated on logout or token expiry.",
      responsibilities: [
        "Tested complete customer signup, login, forgot password, and OTP verification journeys.",
        "Verified mandatory field validations, email/mobile format rules, and password strength rules.",
        "Tested invalid credentials, incorrect/expired/reused OTPs, and session logout behavior."
      ],
      functional: [
        "Customer Signup with valid unique mobile number, email, and password.",
        "Customer Login via supported authentication methods (credentials / OTP).",
        "Forgot Password workflow and password reset confirmation.",
        "Session persistence across app relaunch vs. session clearing upon Logout."
      ],
      positive: [
        "Register a new customer with valid mobile, email, and strong password, then verify OTP.",
        "Log in with valid registered credentials and confirm redirect to customer home screen.",
        "Reset forgotten password using a valid OTP and log in with the new password."
      ],
      negative: [
        "Submit signup or login with empty mandatory fields, invalid email format, or non-numeric/short mobile numbers.",
        "Attempt login with wrong password or unregistered mobile/email.",
        "Enter an incorrect OTP, expired OTP, or attempt to reuse an already consumed OTP."
      ],
      boundary: [
        "Mobile number minimum/maximum digit length boundaries and country-code handling.",
        "Password minimum/maximum character boundary and special-character validation.",
        "Rapid multiple OTP resend requests and back-button navigation after logout."
      ],
      integration:
        "Verified OTP dispatch/verification flow with backend authentication services and confirmed authenticated customer profile syncs with wallet and tier initialization.",
      adminVerification:
        "Verified newly registered customer accounts appear accurately in Admin customer records with active/verified status and correct default Basic tier assignment.",
      e2e:
        "New customer signs up → receives & submits valid OTP → lands on home screen → logs out → triggers Forgot Password → resets password → logs back in seamlessly.",
      bugs:
        "No proprietary client defect IDs are disclosed here. Testing focused on preventing duplicate account creation, stale session reuse after logout, and unclear OTP expiry messages.",
      outcome:
        "Confirmed authentication flows validate inputs reliably, block expired/reused OTPs, and enforce clean session isolation on logout.",
      testCases: [
        {
          tcId: "AUTH-01",
          coverage: "confirmed",
          scenario: "Customer signup with valid details and OTP verification",
          preconditions: "Unregistered mobile number and email address; valid OTP service active.",
          steps: "Open Signup → enter valid name, email, mobile number, and password → submit → enter received OTP → confirm.",
          expected: "Customer account is created, OTP is verified, and user is authenticated into the Customer Application.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "AUTH-02",
          coverage: "confirmed",
          scenario: "Mandatory field and format validation on Signup/Login",
          preconditions: "User is on Signup or Login screen.",
          steps: "Leave mandatory fields blank, then test invalid email (e.g., 'user@') and malformed mobile number → submit.",
          expected: "Clear field-level validation messages appear; form submission is blocked.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "AUTH-03",
          coverage: "confirmed",
          scenario: "Incorrect, expired, and reused OTP rejection",
          preconditions: "Customer requested OTP during Signup or Forgot Password.",
          steps: "1) Enter wrong OTP. 2) Wait past OTP expiry window and submit. 3) Use a valid OTP once, then attempt to reuse the same OTP.",
          expected: "All three attempts are rejected with clear error messages; account access/reset is denied.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "AUTH-04",
          coverage: "confirmed",
          scenario: "Forgot password and password reset login check",
          preconditions: "Customer account exists.",
          steps: "Tap Forgot Password → enter registered contact → verify valid OTP → set new valid password → log in with old password, then new password.",
          expected: "Old password is rejected; login succeeds with the newly reset password.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "AUTH-05",
          coverage: "recommended",
          scenario: "Session invalidation after Logout and back-navigation guard",
          preconditions: "Customer is logged in and has active booking/wallet session.",
          steps: "Tap Logout → confirm logout → attempt device back navigation or deep-link to protected screen.",
          expected: "Session token is cleared; protected screens redirect to Login without exposing cached private data.",
          actual: "[Recommended scenario — no public execution log]",
          status: "Pending Evidence"
        }
      ]
    },
    {
      id: "module-referral",
      code: "MODULE B",
      title: "Referral Code / Referral Discount Module",
      summary: "Customer referral code sharing, admin-configured percentage discount, and 2-booking eligibility enforcement.",
      overview:
        "Enables existing Logibids customers to share referral codes with new customers so eligible new customers receive an admin-configured percentage discount on their first two eligible bookings.",
      businessLogic:
        "An existing customer shares their unique referral code. When a new customer applies a valid code, they receive the admin-configured percentage discount on their first two eligible bookings (Example: on a ₹100 booking with a 10% admin referral setting, the customer receives a ₹10 discount and pays ₹90). From the 3rd booking onward, the referral discount must no longer apply.",
      responsibilities: [
        "Tested valid and invalid referral code application by new customers.",
        "Verified percentage discount calculations across varied booking amounts (e.g., ₹100 at 10% = ₹10).",
        "Validated strict enforcement on Booking #1 and Booking #2, and ensured non-application on Booking #3+.",
        "Checked Admin referral configuration updates, duplicate prevention, and checkout/payment summary reflection."
      ],
      functional: [
        "Applying a valid referral code from an existing customer.",
        "Automatic referral discount calculation on 1st and 2nd eligible bookings.",
        "Disabling referral discount after 2 eligible bookings are completed.",
        "Reflecting exact discount amount in booking summary, payable total, and payment transaction."
      ],
      positive: [
        "New customer applies valid referral code and completes 1st eligible booking of ₹100 with 10% config → ₹10 discount applied.",
        "Same customer completes 2nd eligible booking → configured referral discount still applies accurately.",
        "Admin updates referral discount % → subsequent eligible new customer bookings reflect updated percentage."
      ],
      negative: [
        "Enter non-existent, malformed, or expired referral code.",
        "Attempt to apply multiple referral codes or stack the same referral code twice on one booking.",
        "Attempt to claim referral discount on 3rd booking after completing two eligible bookings.",
        "Existing customer attempting self-referral or using referral code after eligibility window expires."
      ],
      boundary: [
        "Exact transition from 2nd eligible booking (discount ON) to 3rd booking (discount OFF).",
        "Decimal rounding on odd booking amounts (e.g., ₹105 at 10% or 15%) between summary and payment gateway.",
        "Minimum booking fare or cancelled 1st booking behavior: verifying eligibility count is not wrongly consumed or duplicated."
      ],
      integration:
        "Verified referral discount deduction propagates cleanly from booking fare calculation → checkout summary → payment gateway amount → final My Trips receipt.",
      adminVerification:
        "Verified Admin Panel referral configuration (discount percentage, active status, expiry/eligibility rules) updates customer discount calculations and records discount line items accurately in Admin booking details.",
      e2e:
        "Existing customer shares code → New customer applies code → Books Ride #1 (discount applied & paid) → Books Ride #2 (discount applied & paid) → Books Ride #3 (no referral discount).",
      bugs:
        "No client bug IDs are reproduced here. High-risk defect areas tested included double-discount application, stale discount % after admin edits, and booking #3 still receiving discount.",
      outcome:
        "Verified accurate percentage calculation, strict 2-booking cap enforcement, and consistent discount display across booking summary, payment, and Admin logs.",
      testCases: [
        {
          tcId: "REF-01",
          coverage: "confirmed",
          scenario: "Apply valid referral code and verify 10% discount on 1st eligible booking",
          preconditions: "Admin configures referral discount at 10%; new customer has valid referral code from existing user and 0 prior bookings.",
          steps: "Apply referral code → create eligible booking with fare ₹100 → inspect booking summary and proceed to payment.",
          expected: "Referral discount of ₹10 (10% of ₹100) is deducted; final payable amount is ₹90.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "REF-02",
          coverage: "confirmed",
          scenario: "Verify referral discount applies on 2nd eligible booking",
          preconditions: "Referred customer has completed 1st eligible booking with referral discount.",
          steps: "Initiate 2nd eligible booking with valid fare → review summary and complete checkout.",
          expected: "Configured referral discount applies once on the 2nd booking and reflects in final payment.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "REF-03",
          coverage: "confirmed",
          scenario: "Verify referral discount does NOT apply after 2 eligible bookings",
          preconditions: "Referred customer has already received referral discount on 1st and 2nd eligible bookings.",
          steps: "Create a 3rd booking → review fare summary → attempt to re-enter referral code if editable.",
          expected: "No referral discount is applied on the 3rd booking; customer pays full fare.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "REF-04",
          coverage: "confirmed",
          scenario: "Reject invalid, expired, or duplicate referral code attempts",
          preconditions: "Customer is on referral input / checkout promo screen.",
          steps: "Enter invalid code, expired code, and attempt applying a second referral code after one is linked.",
          expected: "Invalid/expired codes display clear validation error; multiple referral codes cannot stack or duplicate discounts.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "REF-05",
          coverage: "confirmed",
          scenario: "Admin referral percentage change & rounding check on varied amounts",
          preconditions: "Admin changes referral discount % (e.g., 10% → 15%).",
          steps: "Update referral % in Admin Panel → initiate new eligible booking with non-round amount (e.g., ₹255) → inspect summary & payment payload.",
          expected: "Updated percentage (15%) is applied with consistent rounding across summary, payment gateway, and Admin record.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        }
      ]
    },
    {
      id: "module-trips",
      code: "MODULE C",
      title: "My Trips Module",
      summary: "Completed trip history, booking IDs, fare breakdowns, locations, payment records, and Admin parity.",
      overview:
        "Provides customers with an auditable record of their completed and historical trips, displaying booking IDs, pickup/drop-off addresses, timestamps, trip status, fare breakdown, and payment method details.",
      businessLogic:
        "Once a trip concludes (or reaches a terminal state like Completed/Cancelled), My Trips must render a single, immutable record matching the exact fare, discounts, taxes, wallet/card payment details, pickup/drop-off points, and timestamps stored by the backend and Admin Panel.",
      responsibilities: [
        "Verified completed trip listing order, pagination/scrolling, and trip details drill-down.",
        "Checked Booking ID, pickup/drop-off locations, date/time accuracy, and trip status consistency.",
        "Audited itemized fare breakdowns and payment method details against checkout and Admin Panel records."
      ],
      functional: [
        "Displaying completed trips in My Trips history list.",
        "Opening trip detail view to inspect Booking ID, route, status, fare breakdown, and payment mode.",
        "Matching timestamps, amounts, and status labels between Customer App and Admin Panel."
      ],
      positive: [
        "Complete a trip paid via card/wallet (with or without referral discount) and verify it appears under Completed Trips with exact fare breakdown.",
        "Compare Booking ID, pickup/drop-off addresses, date/time, and status against Admin trip logs."
      ],
      negative: [
        "Check for missing fields (blank address, missing Booking ID, missing payment mode) on historical trips.",
        "Verify a single completed trip does not appear duplicated in My Trips after pull-to-refresh or retry.",
        "Confirm cancelled or failed-payment booking attempts do not falsely show 'Completed' status or paid receipts."
      ],
      boundary: [
        "Multi-drop or long pickup/drop-off addresses rendering without clipping or overlap.",
        "Empty state handling for a brand-new customer with 0 trips vs. long trip history scrolling.",
        "Trips crossing midnight boundary (date/time formatting and timezone accuracy)."
      ],
      integration:
        "Verified trip completion events from booking/payment backend update My Trips immediately without requiring logout/login.",
      adminVerification:
        "Cross-checked every test Booking ID in Admin Panel trip records to verify identical base fare, discounts, taxes, total paid, pickup/drop-off locations, and trip status.",
      e2e:
        "Customer completes booking & payment → Trip finishes → Open My Trips → Inspect detailed receipt → Reconcile every field in Admin Panel.",
      bugs:
        "No proprietary defect logs are shared. Key defect risks verified included duplicate trip entries, mismatched fare rounding between summary and receipt, and stale trip status labels.",
      outcome:
        "Ensured reliable trip history rendering and 1:1 data consistency between Customer My Trips and Admin Panel trip records.",
      testCases: [
        {
          tcId: "TRP-01",
          coverage: "confirmed",
          scenario: "Verify completed trip details, fare breakdown, and payment info",
          preconditions: "Customer completed at least one booking/trip.",
          steps: "Navigate to My Trips → open the newly completed trip → inspect Booking ID, pickup/drop-off, date/time, itemized fare, discount, and payment method.",
          expected: "All fields display accurately with exact payable total matching checkout receipt.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "TRP-02",
          coverage: "confirmed",
          scenario: "Customer My Trips vs. Admin Panel data consistency",
          preconditions: "Completed trip exists with known Booking ID.",
          steps: "Open trip in Customer App My Trips and locate the same Booking ID in Admin Panel → compare fare, payment mode, status, locations, and timestamps.",
          expected: "100% parity between Customer App trip details and Admin Panel records.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "TRP-03",
          coverage: "confirmed",
          scenario: "Prevent duplicate trips and missing/incorrect fare or status",
          preconditions: "Customer completes a trip and refreshes My Trips multiple times.",
          steps: "Pull to refresh My Trips, reopen app, and inspect trip list for duplicate Booking IDs, missing fields, or wrong status.",
          expected: "Each Booking ID appears exactly once with complete fields and accurate status.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "TRP-04",
          coverage: "recommended",
          scenario: "Empty trip history state and midnight-crossing timestamp check",
          preconditions: "New customer with 0 trips; separate test trip starting before 23:55 and ending after 00:05.",
          steps: "Check My Trips on new account; inspect date/time display on midnight-crossing trip.",
          expected: "New account shows clean empty state; midnight trip displays accurate start/end dates and local time.",
          actual: "[Recommended scenario — no public execution log]",
          status: "Pending Evidence"
        }
      ]
    },
    {
      id: "module-loyalty",
      code: "MODULE D",
      title: "Loyalty Program / Membership Tier Module",
      summary: "Basic, Silver, Gold & Platinum tiers, configurable spending & booking thresholds, and tier progression.",
      overview:
        "Rewards customer retention across four configurable membership tiers: Basic, Silver, Gold, and Platinum — tracking spending and completed bookings to unlock higher tier eligibility and benefits.",
      businessLogic:
        "Every newly registered customer starts in the Basic tier. The Admin configures spending limits and booking count requirements for Silver, Gold, and Platinum (Example: Silver configured at ₹500–₹600 spending and 10 eligible bookings). Important: Whether spending and booking conditions evaluate using AND (both required) or OR (either required) logic is a configurable business rule that must be verified against the actual implementation and Admin configuration rather than assumed.",
      responsibilities: [
        "Verified new customer accounts default to the Basic membership tier upon signup.",
        "Tested Admin-side tier configurations (minimum/maximum spending limits and booking requirements) across Basic, Silver, Gold, and Platinum.",
        "Tested spending accumulation, completed booking counts, tier progress UI, immediate upgrade triggers, and single-condition vs. all-condition behavior.",
        "Executed regression checks whenever Admin tier rules were modified."
      ],
      functional: [
        "Automatic Basic tier assignment on new registration.",
        "Tracking cumulative eligible spend and completed booking counts.",
        "Evaluating tier upgrade eligibility and unlocking tier benefits/discounts.",
        "Synchronizing current tier and progress indicators between Customer App and Admin Panel."
      ],
      positive: [
        "Register new account → confirm Basic tier is assigned with 0 spend and 0 bookings.",
        "Satisfy configured Silver rules (e.g., ₹500–₹600 spend and 10 eligible bookings) → verify customer upgrades to Silver and receives Silver benefits."
      ],
      negative: [
        "Cancelled or failed-payment bookings must not increment eligible spending or completed booking counts.",
        "When AND logic is active, verify meeting only spending (₹550) with fewer than 10 bookings does NOT prematurely upgrade to Silver."
      ],
      boundary: [
        "Exact spending boundaries: ₹499 (below Silver min), ₹500 (exact Silver min), ₹600 (exact Silver max), and ₹601 (above Silver max / Gold entry depending on config).",
        "Exact booking count boundaries: 9 completed bookings vs. 10th completed booking.",
        "Single condition met (spend met, bookings not met OR bookings met, spend not met) tested explicitly against the configured AND/OR rule."
      ],
      integration:
        "Verified completed trip payments update loyalty progress counters in real time and upgraded tier discounts apply on subsequent eligible bookings.",
      adminVerification:
        "Configured Silver/Gold/Platinum spending ranges and booking thresholds in Admin Panel, verified customer tier status in Admin profile matches Customer App, and ran regression after rule changes.",
      e2e:
        "New user starts at Basic → completes eligible bookings & spend up to Silver threshold → upgrades to Silver immediately upon eligibility → enjoys Silver tier benefit on next booking.",
      bugs:
        "No proprietary bug reports are listed. Testing targeted off-by-one boundary defects on min/max spend, cancelled bookings inflating counts, and delayed UI tier refresh.",
      outcome:
        "Validated configurable tier thresholds, boundary transitions, and consistent tier progression tracking across Customer App and Admin Panel.",
      testCases: [
        {
          tcId: "LOY-01",
          coverage: "confirmed",
          scenario: "Verify new customer defaults to Basic tier",
          preconditions: "Customer completes registration and OTP verification.",
          steps: "Open Loyalty / Membership section in Customer App and inspect customer profile in Admin Panel.",
          expected: "Customer is assigned 'Basic' tier by default with zero completed eligible bookings/spend.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "LOY-02",
          coverage: "confirmed",
          scenario: "Single eligibility condition vs. all conditions met (configurable AND/OR check)",
          preconditions: "Admin configures Silver tier (e.g., ₹500–₹600 spend, 10 bookings); verify active rule mode (AND vs. OR) in spec/Admin.",
          steps: "Case 1: Reach ₹550 spend with only 6 bookings. Case 2: Complete 10 bookings with only ₹300 spend. Case 3: Meet both ₹500–₹600 and 10 bookings.",
          expected: "Behavior strictly matches configured AND/OR rule: under AND, upgrade occurs only in Case 3; under OR, single condition triggers per rule.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "LOY-03",
          coverage: "confirmed",
          scenario: "Boundary testing around Silver spending limits (₹499, ₹500, ₹600)",
          preconditions: "Silver tier configured with ₹500 min and ₹600 max spend + required bookings.",
          steps: "Test customer progression at ₹499 total spend, then cross ₹500, and test upper boundary at ₹600.",
          expected: "Eligibility triggers accurately at ₹500 and respects ₹600 upper threshold per tier progression config.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "LOY-04",
          coverage: "confirmed",
          scenario: "Immediate tier upgrade, benefit application & Admin parity",
          preconditions: "Customer is one booking away from Silver/Gold/Platinum qualification.",
          steps: "Complete the qualifying booking → immediately check Loyalty screen, next booking discount/benefit, and Admin customer tier.",
          expected: "Tier upgrades immediately after eligibility is met; tier benefits apply and Admin reflects identical tier.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "LOY-05",
          coverage: "confirmed",
          scenario: "Regression check after Admin modifies tier configuration",
          preconditions: "Existing customers exist in Basic and Silver tiers.",
          steps: "Modify Gold/Silver thresholds in Admin Panel → test progress tracking and new booking eligibility on existing & new accounts.",
          expected: "Updated tier rules take effect cleanly without corrupting existing customer loyalty progress.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        }
      ]
    },
    {
      id: "module-wallet",
      code: "MODULE E",
      title: "My Wallet Module",
      summary: "Wallet balance, payment gateway top-ups, Admin manual credit/debit, booking payments, and ledger accuracy.",
      overview:
        "Manages the customer's in-app wallet balance, supporting online top-ups via the payment gateway, Admin-initiated manual credits/debits, booking deductions, and itemized transaction history.",
      businessLogic:
        "Customers can add funds via the Payment Gateway or receive manual credit/debit adjustments from Admin. Wallet balance increases only on confirmed successful top-ups or Admin credits, decreases on confirmed wallet booking payments or Admin debits, and prevents payment when balance is insufficient (unless split payment is supported).",
      responsibilities: [
        "Tested customer wallet top-ups (successful, failed, cancelled, and timed-out gateway flows).",
        "Verified Admin manual wallet credit and manual debit operations and immediate customer balance updates.",
        "Validated wallet deduction on booking payments, insufficient balance blocking, and multiple/duplicate transaction safeguards.",
        "Audited wallet transaction history accuracy and balance parity between Customer App and Admin Panel."
      ],
      functional: [
        "Viewing live wallet balance and chronological transaction history.",
        "Adding money to wallet via payment gateway.",
        "Paying for bookings using wallet balance.",
        "Reflecting Admin manual credit and debit adjustments with descriptions/timestamps."
      ],
      positive: [
        "Add ₹500 via valid card → gateway succeeds → wallet balance increases by ₹500 with credit entry in history.",
        "Admin manually credits ₹100 or debits ₹50 → Customer Wallet updates accurately and logs adjustment.",
        "Pay for a ₹120 booking using sufficient wallet balance → balance reduces by ₹120 and debit entry appears."
      ],
      negative: [
        "Gateway top-up fails, declines, or is cancelled → wallet balance remains unchanged (no phantom credit).",
        "Attempt wallet-only booking payment when wallet balance is less than fare (insufficient balance handling).",
        "Admin attempting manual debit exceeding current customer wallet balance (preventing unintended negative balance)."
      ],
      boundary: [
        "Exact balance match: wallet balance ₹100 paying for a ₹100 booking (resulting in ₹0.00).",
        "Multiple rapid top-up or booking attempts / duplicate webhook replay protection.",
        "Minimum and maximum single top-up amount limits."
      ],
      integration:
        "Verified end-to-end sync across Customer Wallet UI ↔ Backend Ledger ↔ Payment Gateway Webhooks ↔ Admin Wallet Management.",
      adminVerification:
        "Performed manual wallet credit and debit actions from Admin Panel and verified exact balance, transaction type, amount, and timestamp match in Customer My Wallet.",
      e2e:
        "Start with ₹0 wallet → Top up ₹500 via gateway → Verify Gateway Dashboard + Admin + App → Admin credits ₹50 → Book trip using wallet → Inspect updated balance and transaction history.",
      bugs:
        "No proprietary bug IDs are included. Critical risk checks focused on preventing double credits from duplicate top-up callbacks and stale cached wallet balances.",
      outcome:
        "Verified accurate wallet accounting across top-ups, Admin adjustments, and booking deductions with clean ledger reconciliation.",
      testCases: [
        {
          tcId: "WAL-01",
          coverage: "confirmed",
          scenario: "Successful wallet top-up via payment gateway",
          preconditions: "Customer logged in with initial wallet balance ₹X.",
          steps: "Open My Wallet → enter ₹500 → complete payment using valid test card → inspect wallet balance & history.",
          expected: "Balance updates to ₹(X + 500); credit transaction appears with gateway reference ID and timestamp.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "WAL-02",
          coverage: "confirmed",
          scenario: "Failed / cancelled wallet top-up does not credit balance",
          preconditions: "Customer initiates ₹500 wallet top-up.",
          steps: "Cancel payment or use declining test card on gateway screen → return to My Wallet.",
          expected: "Wallet balance remains unchanged at ₹X; no successful credit entry is added.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "WAL-03",
          coverage: "confirmed",
          scenario: "Admin manual wallet credit and debit synchronization",
          preconditions: "Customer account visible in Admin Panel.",
          steps: "1) Admin manually credits ₹200. 2) Check Customer Wallet. 3) Admin manually debits ₹75. 4) Check Customer Wallet & history.",
          expected: "Customer wallet reflects +₹200 then -₹75 accurately with matching transaction entries in both App and Admin.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "WAL-04",
          coverage: "confirmed",
          scenario: "Wallet payment with sufficient vs. insufficient balance",
          preconditions: "Booking fare is ₹150; test with wallet balance ₹150 (exact) and ₹90 (insufficient).",
          steps: "Attempt booking payment using wallet for both balances.",
          expected: "₹150 balance succeeds leaving ₹0; ₹90 balance is blocked with insufficient balance prompt (or requires split/alternate payment).",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "WAL-05",
          coverage: "confirmed",
          scenario: "Prevent duplicate credit on repeated top-up / multiple transactions",
          preconditions: "Customer performs consecutive transactions or experiences slow network on payment return.",
          steps: "Tap pay twice rapidly or replay confirmation callback → inspect wallet ledger and Admin transactions.",
          expected: "Each unique confirmed payment credits/debits wallet exactly once; no duplicate ledger entries occur.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        }
      ]
    },
    {
      id: "module-payment",
      code: "MODULE F",
      title: "Payment Gateway Testing",
      summary: "Card validation, transaction states, webhook/callback verification, and Gateway Dashboard reconciliation.",
      overview:
        "Covers full end-to-end online payment integration testing in the Customer Application — spanning client card entry, gateway processing states, backend webhook/callback handling, and post-test Merchant Dashboard auditing.",
      businessLogic:
        "Every online booking payment or wallet top-up must securely transmit the exact payable amount to the payment gateway, handle all gateway outcomes (Success, Failed, Cancelled, Declined, Timeout), process backend webhooks idempotently without duplicate updates, and match the Payment Gateway Merchant Dashboard record 1:1.",
      responsibilities: [
        "Tested valid, invalid, expired, invalid-CVV, and wrong-expiry card scenarios.",
        "Tested success, failure, user cancellation, bank decline, timeout, duplicate attempts, and mid-payment network interruption.",
        "Validated backend webhook/callback receipt, status mapping, and duplicate webhook protection.",
        "Logged into the Payment Gateway Merchant Dashboard after testing to reconcile transaction ID, amount, status, and date/time against App and Admin Panel."
      ],
      functional: [
        "Card form validation and gateway checkout handoff.",
        "Handling all transaction statuses and displaying matching Transaction IDs.",
        "Backend webhook/callback processing for booking and wallet updates.",
        "3-way transaction reconciliation across Gateway Dashboard, Admin Panel, and Customer App."
      ],
      positive: [
        "Pay booking with valid card → gateway succeeds → webhook confirms → booking marked Paid → verified in Gateway Merchant Dashboard.",
        "Verify Transaction ID, amount, status, and timestamp match across Customer App, Admin Panel, and Gateway Dashboard."
      ],
      negative: [
        "Invalid card number, expired card, invalid CVV, or incorrect expiry date.",
        "Declined transaction, failed payment, user-cancelled gateway session, or gateway timeout.",
        "Network disconnection during 3DS/payment callback return and duplicate submit attempts."
      ],
      boundary: [
        "Duplicate webhook delivery for the same transaction reference (idempotency check).",
        "Minimum/decimal payable amounts (e.g., after ₹10 referral discount) matching gateway currency precision.",
        "Payment timeout right at gateway session expiration boundary."
      ],
      integration:
        "True end-to-end integration testing connecting Customer App → Backend Payment Service → External Payment Gateway → Backend Webhooks → Admin Panel & Gateway Merchant Dashboard.",
      adminVerification:
        "Verified Admin payment logs match Gateway Dashboard transaction ID, amount, timestamp, and final status, flagging any sync discrepancies between gateway and application.",
      e2e:
        "Initiate card payment → Complete/fail on gateway → Verify webhook callback updates backend → Check Customer booking/wallet status → Audit Admin Panel → Log into Gateway Merchant Dashboard and reconcile every field.",
      bugs:
        "No proprietary bug IDs are disclosed. This testing approach directly catches silent webhook failures, stuck 'Pending' bookings after gateway success, and duplicate wallet credits.",
      outcome:
        "Delivered verified end-to-end payment integrity across UI, backend webhooks, Admin records, and the Merchant Gateway Dashboard.",
      testCases: [
        {
          tcId: "PAY-01",
          coverage: "confirmed",
          scenario: "Card validation errors (invalid number, expired card, invalid CVV/expiry)",
          preconditions: "Customer is on card payment screen.",
          steps: "Submit invalid card number, past expiry date, wrong CVV length/value, and valid card details.",
          expected: "Invalid card inputs are rejected with clear error feedback; no unauthorized charge occurs.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "PAY-02",
          coverage: "confirmed",
          scenario: "Failed, cancelled, declined, and timed-out payment status sync",
          preconditions: "Customer initiates booking or wallet payment.",
          steps: "Simulate failed card, user cancel, bank decline, and session timeout on gateway → inspect Customer App & Admin Panel.",
          expected: "Payment status shows Failed/Cancelled accurately; booking is not marked Paid and wallet is not credited.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "PAY-03",
          coverage: "confirmed",
          scenario: "Network interruption and duplicate payment attempt protection",
          preconditions: "Customer submits valid card payment.",
          steps: "Drop network mid-redirect or double-click Pay button → restore connection → inspect transaction logs.",
          expected: "System avoids duplicate charges/orders and resolves final state accurately once network/callback completes.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "PAY-04",
          coverage: "confirmed",
          scenario: "Webhook / callback validation & duplicate webhook idempotency",
          preconditions: "Payment gateway configured to send webhooks/callbacks to backend.",
          steps: "Execute success and failure payments → verify backend receives callback, updates exact booking/wallet status, and ignores duplicate replay of the same webhook.",
          expected: "Backend updates correct record once matching callback amount/reference; duplicate webhook does not double-credit or duplicate booking.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "PAY-05",
          coverage: "confirmed",
          scenario: "Payment Gateway Merchant Dashboard 3-way reconciliation",
          preconditions: "Test payments completed; access to Payment Gateway Merchant Dashboard.",
          steps: "Log into Merchant Dashboard → search by Transaction ID → verify amount, status, date & time → compare against Customer App & Admin Panel.",
          expected: "Transaction ID, amount, status, and timestamp match across Gateway Dashboard, Admin Panel, and Customer App.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        }
      ]
    },
    {
      id: "module-localization",
      code: "MODULE G",
      title: "Localization Testing – Arabic and Malayalam",
      summary: "Arabic (RTL) & Malayalam translation accuracy, script rendering, layout responsiveness, and consistency.",
      overview:
        "Ensures the Logibids Customer Application delivers an accurate, readable, and visually unbroken experience for Arabic (Right-to-Left) and Malayalam (Indic script) users across every customer screen.",
      businessLogic:
        "Switching the customer app language to Arabic must translate UI strings, errors, and labels into Arabic while flipping the layout direction to RTL (Right-to-Left). Switching to Malayalam must translate content cleanly and render complex Malayalam characters accurately without overlapping or clipping.",
      responsibilities: [
        "Tested complete customer UI in Arabic (RTL) and Malayalam across auth, booking, payment, wallet, profile, and error screens.",
        "Cross-verified translated strings using Google Translate and other translation reference platforms to flag inaccurate or inconsistent translations.",
        "Audited Arabic RTL layout mirroring, text alignment, Malayalam font rendering, text clipping/overlapping, and screen responsiveness."
      ],
      functional: [
        "Switching language between English, Arabic, and Malayalam.",
        "Verifying navigation menus, buttons, labels, booking details, payment screens, and wallet screens in target languages.",
        "Verifying server error messages and client validation messages appear in the selected language."
      ],
      positive: [
        "Select Arabic → confirm full RTL layout direction, mirrored icons/navigation, and accurate Arabic translations across screens.",
        "Select Malayalam → confirm crisp Malayalam glyph rendering and consistent terminology across booking, wallet, and profile flows."
      ],
      negative: [
        "Detect untranslated English fallback strings on validation alerts, toast messages, or dynamic API error responses.",
        "Identify awkward, literal, or contextually wrong translations via Google Translate and external reference checks."
      ],
      boundary: [
        "Long Malayalam words inside narrow buttons, tabs, and badges causing truncation or text overlap.",
        "Mixed RTL/LTR content (Arabic text combined with English Booking IDs, phone numbers, email addresses, and currency values).",
        "Small-screen mobile responsiveness across localized forms and payment summary cards."
      ],
      integration:
        "Verified dynamic backend messages (validation errors, trip status labels, wallet transaction descriptions) honor the customer's selected locale.",
      adminVerification:
        "Verified localized labels or dynamic status/tier names configured or stored in Admin display consistently in the Customer App.",
      e2e:
        "Switch language to Arabic (RTL) → walk through Signup/Login, Booking, Payment, Wallet, and My Trips → repeat in Malayalam → log translation or UI alignment defects.",
      bugs:
        "No client defect IDs are reproduced. Typical issues caught in localization QA include RTL icon mirroring gaps, untranslated error popups, and Malayalam text clipping on compact buttons.",
      outcome:
        "Improved multi-language usability, translation consistency, and RTL/Indic script visual polish across customer screens.",
      testCases: [
        {
          tcId: "LOC-01",
          coverage: "confirmed",
          scenario: "Arabic RTL layout mirroring and alignment check",
          preconditions: "Customer App language switched to Arabic.",
          steps: "Inspect navigation bar, back arrows, form inputs, booking summary, payment screen, profile, and My Wallet.",
          expected: "Layout mirrors cleanly to Right-to-Left; text aligns right and navigation icons flip appropriately.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "LOC-02",
          coverage: "confirmed",
          scenario: "Malayalam character rendering, clipping, and overlap check",
          preconditions: "Customer App language switched to Malayalam on mobile viewports.",
          steps: "Review headings, CTA buttons, tabs, booking details, and wallet history for broken glyphs, truncation, or overlapping labels.",
          expected: "All Malayalam characters render crisply with no clipped, truncated, or overlapping UI elements.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "LOC-03",
          coverage: "confirmed",
          scenario: "Translation accuracy & consistency check using reference platforms",
          preconditions: "Arabic and Malayalam screens active across all modules.",
          steps: "Cross-check key labels, navigation terms, buttons, and messages using Google Translate and additional translation reference tools.",
          expected: "Translations are contextually accurate, consistent across screens, and free of unintended English fallback text.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        },
        {
          tcId: "LOC-04",
          coverage: "confirmed",
          scenario: "Localized validation and error messages across auth and payments",
          preconditions: "Language set to Arabic or Malayalam.",
          steps: "Trigger empty-field validation, invalid OTP error, insufficient wallet alert, and failed payment message.",
          expected: "All inline validation and error messages display in the active language without layout distortion.",
          actual: "[Execution evidence archived — confidential]",
          status: "Pending Evidence"
        }
      ]
    }
  ];

  const container = document.getElementById("modulesContainer");
  const expandAllBtn = document.getElementById("expandAllModulesBtn");
  const collapseAllBtn = document.getElementById("collapseAllModulesBtn");
  const filterButtons = document.querySelectorAll("[data-coverage-filter]");

  let activeCoverageFilter = "all";

  const renderTestCaseRows = (cases) => {
    const filtered = cases.filter((tc) => activeCoverageFilter === "all" || tc.coverage === activeCoverageFilter);
    if (filtered.length === 0) {
      return `<tr><td colspan="7" class="empty-filter-row">No test cases match the selected coverage filter in this module.</td></tr>`;
    }
    return filtered
      .map(
        (tc) => `
      <tr data-coverage="${tc.coverage}">
        <td class="tc-id-cell">
          <strong>${tc.tcId}</strong>
          <span class="cov-pill ${tc.coverage}">${tc.coverage === "confirmed" ? "Confirmed" : "Recommended"}</span>
        </td>
        <td>${tc.scenario}</td>
        <td>${tc.preconditions}</td>
        <td>${tc.steps}</td>
        <td>${tc.expected}</td>
        <td class="placeholder-cell">${tc.actual}</td>
        <td><span class="status-placeholder">${tc.status}</span></td>
      </tr>
    `
      )
      .join("");
  };

  const renderModules = () => {
    if (!container) return;
    container.innerHTML = modulesData
      .map(
        (mod, index) => `
      <article class="module-doc-item ${index === 0 ? "open" : ""}" id="${mod.id}">
        <button class="module-doc-trigger" type="button" aria-expanded="${index === 0}">
          <div class="mod-trigger-left">
            <span class="mod-code-pill">${mod.code}</span>
            <div>
              <h3>${mod.title}</h3>
              <p>${mod.summary}</p>
            </div>
          </div>
          <span class="mod-toggle-symbol" aria-hidden="true">${index === 0 ? "−" : "+"}</span>
        </button>

        <div class="module-doc-body">
          <div class="doc-sections-grid">
            <div class="doc-block">
              <h4>1. Module Overview</h4>
              <p>${mod.overview}</p>
            </div>
            <div class="doc-block">
              <h4>2. Business Logic</h4>
              <p>${mod.businessLogic}</p>
            </div>
            <div class="doc-block full-span">
              <h4>3. My QA Responsibilities</h4>
              <ul>${mod.responsibilities.map((r) => `<li>${r}</li>`).join("")}</ul>
            </div>
            <div class="doc-block">
              <h4>4. Functional Test Scenarios</h4>
              <ul>${mod.functional.map((f) => `<li>${f}</li>`).join("")}</ul>
            </div>
            <div class="doc-block">
              <h4>5. Positive Test Cases</h4>
              <ul>${mod.positive.map((p) => `<li>${p}</li>`).join("")}</ul>
            </div>
            <div class="doc-block">
              <h4>6. Negative Test Cases</h4>
              <ul>${mod.negative.map((n) => `<li>${n}</li>`).join("")}</ul>
            </div>
            <div class="doc-block">
              <h4>7. Boundary &amp; Edge Cases</h4>
              <ul>${mod.boundary.map((b) => `<li>${b}</li>`).join("")}</ul>
            </div>
            <div class="doc-block">
              <h4>8. Integration Testing</h4>
              <p>${mod.integration}</p>
            </div>
            <div class="doc-block">
              <h4>9. Admin Panel Verification</h4>
              <p>${mod.adminVerification}</p>
            </div>
            <div class="doc-block full-span">
              <h4>10. End-to-End Scenarios</h4>
              <p>${mod.e2e}</p>
            </div>
            <div class="doc-block">
              <h4>11. Critical Bugs / Defects</h4>
              <p>${mod.bugs}</p>
            </div>
            <div class="doc-block doc-outcome">
              <h4>12. Testing Outcome</h4>
              <p>${mod.outcome}</p>
            </div>
          </div>

          <div class="tc-table-wrap">
            <div class="tc-table-header">
              <h4>Structured Test Case Suite — ${mod.title}</h4>
              <span>Scroll horizontally on smaller screens →</span>
            </div>
            <div class="table-scroll">
              <table class="tc-table">
                <thead>
                  <tr>
                    <th>TC ID</th>
                    <th>Test Scenario</th>
                    <th>Preconditions</th>
                    <th>Test Steps</th>
                    <th>Expected Result</th>
                    <th>Actual Result</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  ${renderTestCaseRows(mod.testCases)}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    // Bind accordion toggles
    container.querySelectorAll(".module-doc-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".module-doc-item");
        if (!item) return;
        const isOpen = item.classList.toggle("open");
        trigger.setAttribute("aria-expanded", String(isOpen));
        const sym = trigger.querySelector(".mod-toggle-symbol");
        if (sym) sym.textContent = isOpen ? "−" : "+";
      });
    });
  };

  const openModuleByHash = () => {
    const hash = window.location.hash;
    if (!hash || !hash.startsWith("#module-")) return;
    const target = document.querySelector(hash);
    if (!target || !target.classList.contains("module-doc-item")) return;
    target.classList.add("open");
    const trigger = target.querySelector(".module-doc-trigger");
    const sym = target.querySelector(".mod-toggle-symbol");
    if (trigger) trigger.setAttribute("aria-expanded", "true");
    if (sym) sym.textContent = "−";
  };

  renderModules();
  openModuleByHash();
  window.addEventListener("hashchange", openModuleByHash);

  // Module Jump Links also auto-expand target module
  document.querySelectorAll('a[href^="#module-"]').forEach((anchor) => {
    anchor.addEventListener("click", () => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (!target) return;
      target.classList.add("open");
      const trigger = target.querySelector(".module-doc-trigger");
      const sym = target.querySelector(".mod-toggle-symbol");
      if (trigger) trigger.setAttribute("aria-expanded", "true");
      if (sym) sym.textContent = "−";
    });
  });

  // Expand All / Collapse All Controls
  if (expandAllBtn && container) {
    expandAllBtn.addEventListener("click", () => {
      container.querySelectorAll(".module-doc-item").forEach((item) => {
        item.classList.add("open");
        const trigger = item.querySelector(".module-doc-trigger");
        const sym = item.querySelector(".mod-toggle-symbol");
        if (trigger) trigger.setAttribute("aria-expanded", "true");
        if (sym) sym.textContent = "−";
      });
    });
  }

  if (collapseAllBtn && container) {
    collapseAllBtn.addEventListener("click", () => {
      container.querySelectorAll(".module-doc-item").forEach((item) => {
        item.classList.remove("open");
        const trigger = item.querySelector(".module-doc-trigger");
        const sym = item.querySelector(".mod-toggle-symbol");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
        if (sym) sym.textContent = "+";
      });
    });
  }

  // Filter Test Cases by Confirmed vs Recommended
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCoverageFilter = btn.getAttribute("data-coverage-filter") || "all";
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

      // Preserve currently open module IDs across re-render
      const openIds = new Set(
        Array.from(document.querySelectorAll(".module-doc-item.open")).map((el) => el.id)
      );
      renderModules();
      document.querySelectorAll(".module-doc-item").forEach((el) => {
        const shouldOpen = openIds.has(el.id);
        el.classList.toggle("open", shouldOpen);
        const trigger = el.querySelector(".module-doc-trigger");
        const sym = el.querySelector(".mod-toggle-symbol");
        if (trigger) trigger.setAttribute("aria-expanded", String(shouldOpen));
        if (sym) sym.textContent = shouldOpen ? "−" : "+";
      });
    });
  });
})();
