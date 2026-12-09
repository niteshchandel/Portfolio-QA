(() => {
  "use strict";

  // 1. Mobile Navigation Toggle
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.getElementById("navLinks");

  const closeMenu = () => {
    if (!menuButton || !navLinks) return;
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
  };

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  // 2. Scroll-Spy Active Navigation Link
  const navAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const trackedSections = navAnchors
    .map((anchor) => document.querySelector(anchor.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && trackedSections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navAnchors.forEach((anchor) => {
            anchor.classList.toggle("active", anchor.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );
    trackedSections.forEach((section) => spyObserver.observe(section));
  }

  // 3. Multi-Domain SaaS Product Tabs
  const domainTabs = document.querySelectorAll(".domain-tab");
  const domainCards = document.querySelectorAll("[data-domain-card]");

  if (domainTabs.length > 0 && domainCards.length > 0) {
    domainTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const selected = tab.getAttribute("data-domain");

        domainTabs.forEach((btn) => {
          const isActive = btn === tab;
          btn.classList.toggle("active", isActive);
          btn.setAttribute("aria-selected", String(isActive));
        });

        domainCards.forEach((card) => {
          const cardDomain = card.getAttribute("data-domain-card");
          const shouldShow = selected === "all" || cardDomain === selected;
          card.classList.toggle("is-hidden", !shouldShow);
        });
      });
    });
  }

  // 4. Real-World QA Challenges & Case Studies (10 Practical Case Studies)
  const caseStudies = [
    {
      id: "01",
      tag: "MOBILITY · PRICING ENGINE",
      title: "Complex Taxi Fare Calculation Validation",
      scenario:
        "On ride-hailing and mobility platforms, final trip charges combine base fare, distance (per-km), duration (per-min), peak-hour surge multipliers, waiting charges, minimum fare thresholds, and platform/service-provider taxes.",
      objective:
        "Ensure estimated and final trip fares match configured business rules across immediate, scheduled, shared, and multi-drop rides without rounding or calculation discrepancies.",
      approach:
        "Built a pricing verification matrix comparing Admin fare configuration, Postman fare-estimation API responses, and final invoice totals shown on Customer, Driver, and Admin views.",
      scenarios: [
        "Trip shorter than minimum distance threshold vs. long-distance per-km + per-min breakdown",
        "Surge multiplier applied during peak window vs. ride crossing out of surge window",
        "Driver waiting time exceeding free grace period and triggering per-minute waiting fees",
        "Multi-drop route recalculation when an intermediate stop is added or skipped"
      ],
      expected:
        "Every fare component rounds consistently, matches API payloads, and reconciles between passenger receipt and driver payout.",
      impact:
        "Prevented fare overcharges/undercharges before release, reducing billing disputes and protecting marketplace payout accuracy."
    },
    {
      id: "02",
      tag: "FINTECH · CHECKOUT",
      title: "Wallet, Cash and Online Payment Testing",
      scenario:
        "Multi-service SaaS platforms support cash-on-delivery/ride, in-app wallet balances, online card/gateway payments, and split wallet + online settlements.",
      objective:
        "Guarantee accurate balance deductions, idempotent order creation, and reliable refund/reversal handling across payment success, timeout, and failure states.",
      approach:
        "Executed end-to-end transaction tests across Customer checkout, payment gateway callbacks, Admin ledger logs, and Driver/Merchant settlement summaries.",
      scenarios: [
        "Partial wallet balance combined with online payment when remaining amount succeeds or fails",
        "Double-tap or network drop during payment confirmation to ensure no duplicate charge or duplicate order",
        "Order cancellation before and after merchant/driver acceptance verifying refund to wallet vs. card",
        "Cash payment trip completion reconciling driver cash-in-hand and platform commission deduction"
      ],
      expected:
        "Wallet ledger updates atomically, failed online attempts leave wallet balances intact, and refunds follow configured cancellation policies.",
      impact:
        "Eliminated duplicate order creation and silent wallet deduction bugs during unstable network conditions."
    },
    {
      id: "03",
      tag: "COMMERCE · PROMOTIONS",
      title: "Loyalty Points and Promotional Discount Validation",
      scenario:
        "E-commerce, grocery, and food delivery checkouts allow customers to apply promo codes, BOGO offers, and loyalty point redemptions alongside taxes and delivery fees.",
      objective:
        "Validate discount stacking limits, minimum cart eligibility, BOGO item pairing rules, and tax calculation order.",
      approach:
        "Designed boundary and combination test matrices covering valid, expired, first-order-only, category-restricted, and maximum-cap promotions.",
      scenarios: [
        "Promo code applied below minimum cart value, then cart quantity increased to cross threshold",
        "Removing an item after applying BOGO or loyalty points to verify automatic discount recalculation",
        "Redeeming loyalty points at minimum/maximum cap boundaries while verifying tax base rules",
        "Attempting to stack incompatible promo codes or reuse single-use coupons across devices"
      ],
      expected:
        "Invalid or ineligible offers show clear user feedback; eligible discounts and loyalty redemptions recalculate dynamically as the cart changes.",
      impact:
        "Protected revenue margins from coupon abuse and ensured transparent, predictable checkout totals."
    },
    {
      id: "04",
      tag: "MULTI-ROLE · ECOSYSTEM",
      title: "Multi-Role Workflow Testing (Customer, Merchant, SP, Driver & Admin)",
      scenario:
        "A single order or booking traverses up to five connected interfaces: Customer App, Merchant/Store Panel, Service Provider/Bidding App, Driver App, and Super Admin.",
      objective:
        "Verify real-time state synchronization, role permissions, notifications, and data consistency across every handoff in the ecosystem.",
      approach:
        "Ran synchronized multi-device test sessions with separate role accounts logged in simultaneously across mobile apps and web admin panels.",
      scenarios: [
        "Customer places order → Merchant accepts/prepares → Driver receives assignment → Pickup & delivery completion",
        "LogiBids bid flow: User posts job → Multiple Service Providers place bids → User accepts one → Losing bids close",
        "Admin cancels or reassigns an active job mid-flight and verifies immediate UI state update on Driver & Customer apps",
        "Merchant marks an item out-of-stock before acceptance vs. during active cart session"
      ],
      expected:
        "Status transitions propagate cleanly across all connected roles with zero orphaned orders or stale states.",
      impact:
        "Caught cross-app sync delays and role-permission gaps early, ensuring smooth operational handoffs in production."
    },
    {
      id: "05",
      tag: "CROSS-PLATFORM · PARITY",
      title: "Android vs iOS vs Web Functionality Comparison",
      scenario:
        "Hybrid mobile and web clients share backend APIs but frequently diverge in UI rendering, permissions, deep links, keyboard handling, and OS-specific location services.",
      objective:
        "Maintain functional parity and consistent business rule enforcement across Android, iOS, and desktop/mobile Web browsers.",
      approach:
        "Executed side-by-side feature verification on Android devices, iOS devices, and major desktop browsers for every sprint release.",
      scenarios: [
        "Comparing live GPS tracking smoothness, background location permissions, and map pin updates on Android vs. iOS",
        "Checkout form validation, date/time pickers for scheduled rides, and currency formatting across Web, Android, and iOS",
        "Push notification tap deep-linking directly into active order/trip details on locked vs. foreground app states",
        "Cross-browser layout and responsive behavior across Chrome, Safari, Edge, and Firefox"
      ],
      expected:
        "Core user journeys behave identically across platforms, with platform-specific OS prompts handled gracefully.",
      impact:
        "Surfaced iOS-only layout clipping and Android background-tracking edge cases prior to app store submissions."
    },
    {
      id: "06",
      tag: "CONFIGURATION · ADMIN",
      title: "Dynamic Admin Configuration Testing",
      scenario:
        "Multi-tenant SaaS platforms rely heavily on Super Admin toggles for commission percentages, tax rates, surge rules, service zones, payment methods, and vertical activation.",
      objective:
        "Confirm that admin configuration updates take effect accurately on client apps without breaking in-progress orders or cached sessions.",
      approach:
        "Tested configuration changes systematically in Admin Panel, waited/refreshed client sessions, and verified API responses and live UI behavior.",
      scenarios: [
        "Updating Service Provider tax or platform commission rate and checking newly created vs. already-accepted bookings",
        "Toggling cash/wallet payment availability per city or tenant and verifying checkout options update",
        "Enabling/disabling scheduled booking lead times or geofenced service zones",
        "Validating boundary inputs in Admin forms (0%, 100%, negative values, decimal precision)"
      ],
      expected:
        "Active bookings honor snapshotted rates while new bookings reflect updated admin rules; invalid admin inputs are blocked.",
      impact:
        "Prevented broken client checkouts caused by misconfigured tenant settings or decimal rounding mismatches."
    },
    {
      id: "07",
      tag: "LOGISTICS · LIFECYCLE",
      title: "Order Lifecycle and Delivery Workflow Validation",
      scenario:
        "Food, grocery, pharmacy, and laundry orders follow multi-stage lifecycles (Placed → Accepted → Processing/Preparing → Ready → Picked Up → In Transit → Delivered/Returned).",
      objective:
        "Ensure valid state transitions, accurate timestamps, driver assignment logic, and proper handling of exceptions like returns or rejections.",
      approach:
        "Mapped every allowed and disallowed state transition and tested forward, cancellation, and exception paths across all verticals.",
      scenarios: [
        "Laundry two-leg workflow: scheduled pickup → merchant processing status updates → return delivery scheduling",
        "Pharmacy order flow where prescription upload or verification is required before merchant acceptance",
        "Driver declining or timing out on a delivery request to verify automatic re-broadcast to next available partner",
        "Attempting invalid backward state jumps via concurrent tabs or stale app screens"
      ],
      expected:
        "Only permitted state transitions execute; customers see accurate timeline timestamps and live status updates.",
      impact:
        "Improved delivery workflow reliability across four distinct on-demand verticals sharing one SaaS core."
    },
    {
      id: "08",
      tag: "RELEASE SAFETY · REGRESSION",
      title: "Regression Testing After Feature Updates",
      scenario:
        "Frequent sprint enhancements and multi-tenant customizations risk breaking existing checkout, login, booking, or reporting modules.",
      objective:
        "Safeguard production stability by verifying that new features and bug fixes do not introduce side effects in core journeys.",
      approach:
        "Maintained prioritized smoke, sanity, and full regression suites tailored by impact area and executed them before each build sign-off.",
      scenarios: [
        "Smoke & sanity gate immediately after staging deployment to verify build health before deep testing",
        "Targeted regression on shared pricing/tax modules whenever a discount or commission change ships",
        "End-to-end authentication, profile, search, cart, booking, and order history regression per release cycle",
        "Debugging recurring regression failures with developers to address underlying root causes"
      ],
      expected:
        "All critical P0/P1 flows pass cleanly on release candidate builds with documented regression sign-off.",
      impact:
        "Reduced recurring post-release defects and built stakeholder confidence during rapid sprint deployments."
    },
    {
      id: "09",
      tag: "API · DATA INTEGRITY",
      title: "API Response and Frontend Data Validation",
      scenario:
        "UI screens can occasionally mask backend bugs—such as stale totals, incorrect tax fields, missing error codes, or mismatched status flags.",
      objective:
        "Verify backend REST API accuracy independently via Postman and confirm exact alignment with what Web and mobile interfaces display.",
      approach:
        "Executed Postman collections against booking, fare, cart, and order endpoints, inspecting payloads, status codes, and response JSON alongside UI views.",
      scenarios: [
        "Comparing Postman fare-calculation response fields (base, distance, surge, tax, total) against mobile summary UI",
        "Testing HTTP 4xx/5xx error responses (expired session token, invalid booking ID, missing required fields)",
        "Verifying pagination, filtering, and search query API responses for large grocery/e-commerce catalogues",
        "Checking idempotency and response consistency across repeated API calls"
      ],
      expected:
        "APIs return accurate HTTP statuses, clean validation messages, and exact numeric values mirrored on the frontend.",
      impact:
        "Accelerated root-cause isolation by distinguishing backend calculation bugs from frontend rendering defects during triage."
    },
    {
      id: "10",
      tag: "RESILIENCE · EDGE CASES",
      title: "Negative Scenarios and Edge-Case Testing",
      scenario:
        "Real users enter invalid inputs, switch networks mid-checkout, tap buttons repeatedly, cancel at the last second, or apply expired offers.",
      objective:
        "Uncover crashes, silent failures, corrupted data, and unclear error messages under adverse or unexpected usage conditions.",
      approach:
        "Applied equivalence partitioning, boundary value analysis, interruption testing, and exploratory negative testing across all modules.",
      scenarios: [
        "Submitting empty, oversized, special-character, or malformed inputs in signup, address, and bidding fields",
        "Switching between Wi-Fi and mobile data or backgrounding the app mid-booking / mid-payment",
        "Booking a ride or ordering from a merchant outside configured service radius or operating hours",
        "Evaluating AI voice assistant responses for edge prompts, consistency, and hallucination prevention"
      ],
      expected:
        "Applications handle invalid states gracefully with helpful validation messages, zero crashes, and intact data integrity.",
      impact:
        "Hardened user-facing workflows against real-world failure modes before reaching end customers."
    }
  ];

  const caseNav = document.getElementById("caseNav");
  const caseDetailPane = document.getElementById("caseDetailPane");
  const caseAccordionList = document.getElementById("caseAccordionList");
  const toggleAllCasesBtn = document.getElementById("toggleAllCasesBtn");
  const caseWorkbench = document.querySelector(".case-workbench");

  const renderCaseBodyHtml = (item, includeHeader = true) => `
    ${
      includeHeader
        ? `<div class="case-report-head">
            <div class="case-report-kicker">CASE STUDY ${item.id} · ${item.tag}</div>
            <h3>${item.title}</h3>
          </div>`
        : ""
    }
    <div class="case-fields-grid">
      <div class="case-field">
        <h4>Business Scenario</h4>
        <p>${item.scenario}</p>
      </div>
      <div class="case-field">
        <h4>Testing Objective</h4>
        <p>${item.objective}</p>
      </div>
      <div class="case-field full-span">
        <h4>Test Approach</h4>
        <p>${item.approach}</p>
      </div>
      <div class="case-field">
        <h4>Important Test Scenarios</h4>
        <ul>${item.scenarios.map((s) => `<li>${s}</li>`).join("")}</ul>
      </div>
      <div class="case-field">
        <h4>Expected Results</h4>
        <p>${item.expected}</p>
      </div>
      <div class="case-field full-span case-impact-box">
        <h4>QA Value &amp; Impact</h4>
        <p>${item.impact}</p>
      </div>
    </div>
  `;

  let activeCaseIndex = 0;
  let showingAllAccordions = false;

  const selectCase = (index) => {
    activeCaseIndex = index;
    if (caseNav) {
      caseNav.querySelectorAll(".case-nav-btn").forEach((btn, idx) => {
        const isActive = idx === index;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });
    }
    if (caseDetailPane) {
      caseDetailPane.innerHTML = renderCaseBodyHtml(caseStudies[index], true);
    }
  };

  if (caseNav && caseDetailPane && caseAccordionList) {
    caseNav.innerHTML = caseStudies
      .map(
        (item, idx) => `
        <button class="case-nav-btn ${idx === 0 ? "active" : ""}" type="button" role="tab" aria-selected="${idx === 0}" data-case-index="${idx}">
          <span class="case-nav-num">${item.id}</span>
          <span>
            <span class="case-nav-title">${item.title}</span>
            <span class="case-nav-tag">${item.tag}</span>
          </span>
        </button>
      `
      )
      .join("");

    caseNav.querySelectorAll(".case-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectCase(Number(btn.getAttribute("data-case-index")));
      });
    });

    selectCase(0);

    // Populate accordion list for mobile & "Expand All 10" mode
    caseAccordionList.innerHTML = caseStudies
      .map(
        (item, idx) => `
        <article class="case-accordion-item ${idx === 0 ? "open" : ""}">
          <button class="case-accordion-trigger" type="button" aria-expanded="${idx === 0}">
            <span><span class="acc-num">${item.id}</span><strong>${item.title}</strong></span>
            <span class="acc-toggle-icon" aria-hidden="true">${idx === 0 ? "−" : "+"}</span>
          </button>
          <div class="case-accordion-body">
            ${renderCaseBodyHtml(item, false)}
          </div>
        </article>
      `
      )
      .join("");

    caseAccordionList.querySelectorAll(".case-accordion-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".case-accordion-item");
        if (!item) return;
        const isOpen = item.classList.toggle("open");
        trigger.setAttribute("aria-expanded", String(isOpen));
        const icon = trigger.querySelector(".acc-toggle-icon");
        if (icon) icon.textContent = isOpen ? "−" : "+";
      });
    });

    if (toggleAllCasesBtn && caseWorkbench) {
      toggleAllCasesBtn.addEventListener("click", () => {
        showingAllAccordions = !showingAllAccordions;
        caseWorkbench.classList.toggle("is-hidden", showingAllAccordions);
        caseAccordionList.classList.toggle("show-all", showingAllAccordions);

        caseAccordionList.querySelectorAll(".case-accordion-item").forEach((item) => {
          item.classList.toggle("open", showingAllAccordions);
          const trigger = item.querySelector(".case-accordion-trigger");
          const icon = item.querySelector(".acc-toggle-icon");
          if (trigger) trigger.setAttribute("aria-expanded", String(showingAllAccordions));
          if (icon) icon.textContent = showingAllAccordions ? "−" : "+";
        });

        toggleAllCasesBtn.textContent = showingAllAccordions ? "Interactive Workbench View" : "Expand All 10";
      });
    }
  }

  // 5. Copy-to-Clipboard for Email
  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.getAttribute("data-copy");
      if (!value) return;
      const original = button.textContent;
      try {
        await navigator.clipboard.writeText(value);
        button.textContent = "Copied!";
      } catch {
        button.textContent = value;
      }
      setTimeout(() => {
        button.textContent = original;
      }, 2000);
    });
  });

  // 6. Static-Safe Contact Form (mailto composer with validation)
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("senderName");
      const emailInput = document.getElementById("senderEmail");
      const messageInput = document.getElementById("senderMessage");

      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const message = messageInput ? messageInput.value.trim() : "";

      if (!name || !email || !message) {
        formStatus.textContent = "Please fill in your name, email, and message.";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        return;
      }

      const subject = encodeURIComponent(`QA Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      formStatus.textContent = "Opening your email client with the pre-filled message...";
      window.location.href = `mailto:nchandel100@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // 7. Dynamic Copyright Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 8. Subtle Scroll Reveal
  const revealTargets = document.querySelectorAll(
    ".section-heading, .about-copy, .metric-card, .timeline-item, .domain-card, .project-showcase, .expertise-card, .skill-group, .panel-card, .process-card, .award-card, .edu-card, .resume-banner"
  );

  if ("IntersectionObserver" in window) {
    revealTargets.forEach((el) => el.classList.add("reveal"));
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  }
})();
