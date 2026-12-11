(function () {
  document.documentElement.classList.add("js-ready");

  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // -------------------------------------------------------
  // 0A. Hero Vertical Word-Flipping Animation (2.5s cycle)
  // -------------------------------------------------------
  const word1El = document.getElementById("heroWord1");
  const word2El = document.getElementById("heroWord2");
  if (word1El && word2El) {
    const pairs = [
      ["Senior QA", "Engineer."],
      ["Manual & API", "Tester."],
      ["Multi-SaaS", "Specialist."]
    ];
    let pairIdx = 0;

    function flipSlot(el, nextText) {
      if (el.textContent === nextText) return;
      el.classList.add("is-exiting");
      setTimeout(() => {
        el.classList.remove("is-exiting");
        el.classList.add("is-entering");
        el.textContent = nextText;
        void el.offsetWidth;
        el.classList.remove("is-entering");
      }, 260);
    }

    setInterval(() => {
      pairIdx = (pairIdx + 1) % pairs.length;
      flipSlot(word1El, pairs[pairIdx][0]);
      flipSlot(word2El, pairs[pairIdx][1]);
    }, 2500);
  }

  // -------------------------------------------------------
  // 0B. Character-Scramble Decode Animation on Scroll-In
  // -------------------------------------------------------
  const scrambleGlyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  function runScramble(el) {
    const target = el.getAttribute("data-scramble");
    if (!target || el.dataset.scrambling === "1") return;
    el.dataset.scrambling = "1";
    let step = 0;
    const timer = setInterval(() => {
      let out = "";
      for (let i = 0; i < target.length; i++) {
        if (i < step || target[i] === " ") {
          out += target[i];
        } else {
          out += scrambleGlyphs.charAt(Math.floor(Math.random() * scrambleGlyphs.length));
        }
      }
      el.textContent = out;
      step += 1;
      if (step > target.length) {
        clearInterval(timer);
        el.textContent = target;
        el.dataset.scrambling = "0";
      }
    }, 45);
  }

  const scrambleEls = document.querySelectorAll("[data-scramble]");
  const scrambleObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) runScramble(entry.target);
      });
    },
    { threshold: 0.2 }
  );
  scrambleEls.forEach((el) => scrambleObserver.observe(el));

  // -------------------------------------------------------
  // 1. Dark / Light Theme Toggle (persisted)
  // -------------------------------------------------------
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const sunIcon = document.getElementById("themeIconSun");
  const moonIcon = document.getElementById("themeIconMoon");

  function applyTheme(isDark) {
    htmlEl.classList.toggle("dark", isDark);
    sunIcon.style.display = isDark ? "block" : "none";
    moonIcon.style.display = isDark ? "none" : "block";
  }

  const savedTheme = localStorage.getItem("portfolio-theme");
  applyTheme(savedTheme ? savedTheme === "dark" : true);

  themeToggle.addEventListener("click", function () {
    const nextDark = !htmlEl.classList.contains("dark");
    applyTheme(nextDark);
    localStorage.setItem("portfolio-theme", nextDark ? "dark" : "light");
  });

  // -------------------------------------------------------
  // 2. Scroll Reveal & Active Section Highlighting
  // -------------------------------------------------------
  const reveals = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("in-view");
      });
    },
    { threshold: 0.1 }
  );
  reveals.forEach((el) => revealObserver.observe(el));

  const sections = document.querySelectorAll("main section[id]");
  const dotLinks = document.querySelectorAll(".section-dots a");
  const navLinks = document.querySelectorAll(".nav-vertical-links a");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        dotLinks.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === "#" + id);
        });
        navLinks.forEach((a) => {
          const href = a.getAttribute("href");
          const isProject = id.startsWith("project") && href === "#project1";
          a.classList.toggle("active", href === "#" + id || isProject);
        });
      });
    },
    { threshold: 0.35 }
  );
  sections.forEach((s) => sectionObserver.observe(s));

  // -------------------------------------------------------
  // 3. Multi-Domain SaaS Filter Tabs
  // -------------------------------------------------------
  const domainTabs = document.querySelectorAll(".domain-tab");
  const domainCards = document.querySelectorAll("[data-domain-card]");
  domainTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selected = tab.getAttribute("data-domain");
      domainTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      domainCards.forEach((card) => {
        const match = selected === "all" || card.getAttribute("data-domain-card") === selected;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // -------------------------------------------------------
  // 4. Project Full Stories & 10 QA Case Studies Modal
  // -------------------------------------------------------
  const projectStories = {
    "1": {
      label: "// PROJECT 01 · APPTUNIX TECHNOLOGY",
      title: "LogiBids — Bid-Based Logistics QA Story",
      html: `
        <p>Led QA across live Web, Android, iOS, and Admin apps for <strong>LogiBids</strong>, a competitive bid-based transport and goods logistics marketplace.</p>
        <img
          src="assets/logibids-preview.jpg"
          alt="LogiBids mobile application preview"
          style="width:100%;height:auto;border-radius:10px;border:1px solid var(--color-surface-border);"
        />
        <ul class="modal-list">
          <li>Tested transport booking, competitive service provider bidding, offer acceptance, shared rides, and multi-drop route fare recalculation.</li>
          <li>Verified Service Provider (SP) taxes, platform commissions, commission taxes, and loyalty point redemptions across bid tiers.</li>
          <li>Cross-checked real-time synchronization between Customer apps, Driver/SP apps, and Admin configuration rules.</li>
        </ul>
        <p><strong>Explore Deep QA Docs:</strong>
          <a href="logibids-customer.html" target="_blank" rel="noopener noreferrer" style="color:var(--color-secondary);text-decoration:underline;">7-Module Customer App QA Doc ↗</a> ·
          <a href="scheduled-taxi-ride.html" target="_blank" rel="noopener noreferrer" style="color:var(--color-secondary);text-decoration:underline;">Scheduled Taxi Ride Interactive Flow ↗</a> ·
          <a href="logibids-fare-logic.html" target="_blank" rel="noopener noreferrer" style="color:var(--color-secondary);text-decoration:underline;">Immediate &amp; Shared Fare Logic Lab ↗</a>
        </p>
      `
    },
    "2": {
      label: "// PROJECT 02 · APPTUNIX TECHNOLOGY",
      title: "Geolah — Mobility & Logistics QA Story",
      html: `
        <p>Led end-to-end QA for <strong>Geolah</strong>, a B2B and B2C mobility and logistics platform spanning Passenger, Driver/Service Provider, Web, and Admin panels.</p>
        <img
          src="assets/geolah-slide-1.jpg"
          alt="Geolah Book a Ride and Send a Parcel"
          style="width:100%;height:auto;border-radius:10px;border:1px solid var(--color-surface-border);"
        />
        <ul class="modal-list">
          <li>Validated immediate and scheduled rides, shared rides, delivery lifecycles, and vehicle rental workflows.</li>
          <li>Built a pricing matrix verifying base fare, per-km/per-min rates, peak surge multipliers, waiting fees, and minimum fare thresholds.</li>
          <li>Reconciled wallet, cash, and online payment transactions across Customer receipts, Driver payouts, and Admin ledger logs.</li>
          <li>Verified fare-estimation and booking backend endpoints directly using Postman.</li>
        </ul>
        <p><strong>Live Platforms:</strong>
          <a href="https://geolah.com/" target="_blank" rel="noopener noreferrer" style="color:var(--color-secondary);text-decoration:underline;">Website ↗</a> ·
          <a href="https://play.google.com/store/apps/details?id=com.geolah&hl=en_IN" target="_blank" rel="noopener noreferrer" style="color:var(--color-secondary);text-decoration:underline;">Customer App (Google Play) ↗</a> ·
          <a href="https://play.google.com/store/apps/details?id=com.drivers.geolah&hl=en_IN" target="_blank" rel="noopener noreferrer" style="color:var(--color-secondary);text-decoration:underline;">Driver App (Google Play) ↗</a>
        </p>
      `
    },
    "3": {
      label: "// PROJECT 03 · CQLSYS TECHNOLOGY",
      title: "UTG Web Application — E-Commerce QA Story",
      html: `
        <p>Owned sprint-by-sprint manual QA for the <strong>UTG</strong> e-commerce web application across multiple Agile release cycles.</p>
        <ul class="modal-list">
          <li>Authored and executed structured test cases directly in JIRA for 100% requirement-to-test traceability.</li>
          <li>Executed Functional, Regression, Smoke, and Sanity testing each sprint against user story acceptance criteria.</li>
          <li>Validated cart, checkout, promotional rules, and cross-browser UI behavior, driving root-cause defect verification before deployment.</li>
        </ul>
      `
    },
    "4": {
      label: "// 10 REAL-WORLD QA CASE STUDIES",
      title: "Multi-Tenant SaaS & Production QA Scenarios",
      html: `
        <p>Core production QA challenges solved across Food Delivery, Grocery, Ride-Hailing, Laundry, E-commerce, and Pharmacy:</p>
        <ul class="modal-list">
          <li><strong>01 · Mobility Pricing Engine:</strong> Complex taxi fare, surge window, waiting charge &amp; multi-drop calculation validation.</li>
          <li><strong>02 · Fintech Checkout:</strong> Split wallet + online payment idempotency, network drop safety &amp; refund reversals.</li>
          <li><strong>03 · Commerce Promotions:</strong> Promo codes, BOGO rules, loyalty point redemptions &amp; tax/delivery fee math.</li>
          <li><strong>04 · Multi-Role Ecosystem:</strong> End-to-end state sync across Customer, Merchant, SP, Driver &amp; Admin.</li>
          <li><strong>05 · Cross-Platform Parity:</strong> Android vs. iOS vs. Web functional and UI consistency checks.</li>
          <li><strong>06 · Dynamic Admin Config:</strong> Validating live Admin rule toggles propagating immediately to client apps.</li>
          <li><strong>07 · Logistics Lifecycle:</strong> Order placement, acceptance, dispatch, live tracking &amp; completion gates.</li>
          <li><strong>08 · Release Safety:</strong> Targeted regression suites safeguarding existing modules after feature updates.</li>
          <li><strong>09 · API Data Integrity:</strong> Postman request/response reconciliation against frontend UI values.</li>
          <li><strong>10 · Negative &amp; Edge Cases:</strong> Invalid inputs, expired tokens, duplicate taps &amp; boundary conditions.</li>
        </ul>
      `
    },
    "5": {
      label: "// PROJECT 03 · iOS & ANDROID AI KEYBOARD",
      title: "Tone Keyboard — DCE, Rewrite API & Extension QA Story",
      html: `
        <p>Owned end-to-end QA for <strong>Tone Keyboard</strong>, a custom keyboard extension and companion host app that evaluates message tone on-device before calling an AI rewrite service.</p>
        <img
          src="assets/tone-keyboard-slide-1.jpg"
          alt="Tone Keyboard — Tone Intelligence for written communication"
          style="width:100%;height:auto;border-radius:10px;border:1px solid var(--color-surface-border);"
        />
        <ul class="modal-list">
          <li><strong>Deterministic Control Engine (DCE):</strong> Tested on-device linguistic scoring across profanity, threats, accusations, passive-aggression, urgency, and caps/punctuation signals, verifying <code>0–2</code> silent, <code>3–4</code> suggestion chip, and <code>5+</code> auto-suggest thresholds.</li>
          <li><strong>10 Context Multipliers:</strong> Verified sensitivity weighting across Boss (1.6×), Client (1.6×), Public/Partner (1.5×), Peer (1.3×), Parent (1.2×), Dating, Close/Casual Friend, and Sibling contexts.</li>
          <li><strong>Extension, Full Access &amp; Privacy:</strong> Validated Host App ↔ Extension App Group sync, "Allow Full Access" gating, 3s cooldown/debounce throttling, single-sentence payload minimization, email/password PII filtering, and zero persistent message storage.</li>
          <li><strong>Multilingual RTL &amp; StoreKit 2:</strong> Tested English, Spanish, and Arabic (RTL mirroring + Unicode direction marks) plus StoreKit 2 14-day free trial and monthly/yearly subscription entitlements.</li>
        </ul>
        <p><strong>Explore Live Apps &amp; Full QA Doc:</strong>
          <a href="https://apps.apple.com/in/app/tonekeyboard/id6762438123" target="_blank" rel="noopener noreferrer" style="color:var(--color-secondary);text-decoration:underline;">iOS App Store ↗</a> ·
          <a href="https://play.google.com/store/search?q=tone%20keyboard&c=apps&hl=en" target="_blank" rel="noopener noreferrer" style="color:var(--color-secondary);text-decoration:underline;">Google Play ↗</a> ·
          <a href="tone-keyboard-qa.html" target="_blank" rel="noopener noreferrer" style="color:var(--color-secondary);text-decoration:underline;">Complete Tone Keyboard QA Case Study ↗</a>
        </p>
      `
    },
    proof: {
      label: "// VERIFIED QA ARTIFACTS (ANONYMIZED SAMPLES)",
      title: "Real Test Cases & Production Bug Reports",
      html: `
        <p>
          Selected anonymized artifacts from production QA suites across Ride-Hailing,
          Fintech Wallet, Multi-Tenant SaaS (Food / Grocery / E-commerce), Consumer Mobile Apps,
          and AI Voice Assistant workflows.
        </p>
        <div class="proof-tabs" role="tablist">
          <button type="button" class="proof-tab active" data-proof-pane="tcs">Structured Test Cases (714+)</button>
          <button type="button" class="proof-tab" data-proof-pane="bugs">Production Bug Reports (1,000+)</button>
        </div>

        <div class="proof-pane active" data-proof-panel="tcs">
          <div class="proof-card">
            <div class="proof-card-head">
              <span class="proof-id">TC004 · Ride Cancellation Fee Engine</span>
              <span class="proof-badge pass">Pass</span>
            </div>
            <div class="proof-title">Transport Immediate (Prepaid) — Cancellation after driver travelled 0.5 km</div>
            <div class="proof-rows">
              <span><strong>Steps:</strong> Book prepaid immediate ride → Driver starts pickup (0.5 km) → User cancels.</span>
              <span><strong>Expected vs Actual:</strong> Fee = Base $2.00 + ($0.50 × 0.5 km) = $2.25; remainder refunded to wallet. Validated exact deduction.</span>
            </div>
          </div>

          <div class="proof-card">
            <div class="proof-card-head">
              <span class="proof-id">TC058 · Cash Mode Negative Wallet Ledger</span>
              <span class="proof-badge pass">Pass</span>
            </div>
            <div class="proof-title">Cash Payment Mode — Insufficient wallet balance deduction &amp; arrears block</div>
            <div class="proof-rows">
              <span><strong>Steps:</strong> Wallet balance $5 → Trigger $20 cancellation penalty on cash ride.</span>
              <span><strong>Expected vs Actual:</strong> Wallet settles to -$15.00 negative balance and blocks next booking until dues are cleared.</span>
            </div>
          </div>

          <div class="proof-card">
            <div class="proof-card-head">
              <span class="proof-id">TC071 · Admin Config Boundary Failure</span>
              <span class="proof-badge fail">Caught Defect</span>
            </div>
            <div class="proof-title">Admin Cancellation Percentage &gt; 100% or Negative Input Validation</div>
            <div class="proof-rows">
              <span><strong>Steps:</strong> Configure Admin cancellation % to 150% or -10% → Cancel scheduled ride.</span>
              <span><strong>Actual Caught:</strong> Missing range guard accepted 150%, producing cancellation fee &gt; fare and a negative refund.</span>
            </div>
          </div>

          <div class="proof-card">
            <div class="proof-card-head">
              <span class="proof-id">TC136 &amp; TC291 · Payment Idempotency &amp; Subscription</span>
              <span class="proof-badge fail">Caught Defect</span>
            </div>
            <div class="proof-title">Duplicate charge on refresh &amp; deleting last active payment method</div>
            <div class="proof-rows">
              <span><strong>Actual Caught:</strong> Refreshing mid-payment triggered double charge (TC136), and removing the sole active card on an ongoing subscription bypassed warning check (TC291).</span>
            </div>
          </div>

          <div class="proof-card">
            <div class="proof-card-head">
              <span class="proof-id">TC170 &amp; TC196 · Security Input Sanitization</span>
              <span class="proof-badge critical">Security Caught</span>
            </div>
            <div class="proof-title">SQL Injection in promo code &amp; reflected XSS in category search</div>
            <div class="proof-rows">
              <span><strong>Actual Caught:</strong> <code>DROP TABLE</code> crashed promo handler and <code>&lt;script&gt;alert(1)&lt;/script&gt;</code> executed in search; flagged pre-release for strict server-side sanitization.</span>
            </div>
          </div>
        </div>

        <div class="proof-pane" data-proof-panel="bugs">
          <div class="proof-card">
            <div class="proof-card-head">
              <span class="proof-id">LOGIBIDS · USER #134</span>
              <span class="proof-badge fixed">Fixed &amp; Verified</span>
            </div>
            <div class="proof-title">Enquiry Detail — Incorrect tax tooltip label &amp; typography collision</div>
            <div class="proof-rows">
              <span><strong>Actual:</strong> Clicking the tax info icon showed "logibids service charge" instead of "logibids TAX", while "above including detail" overlapped total payable amount.</span>
              <span><strong>Resolution:</strong> Verified updated copy and iOS-matched vertical spacing across User builds.</span>
            </div>
          </div>

          <div class="proof-card">
            <div class="proof-card-head">
              <span class="proof-id">SAAS MERCHANT #96</span>
              <span class="proof-badge critical">High Priority</span>
            </div>
            <div class="proof-title">Edit Inventory — Negative stock (-5) accepted alongside Purchase Limit (999)</div>
            <div class="proof-rows">
              <span><strong>Steps:</strong> Edit Inventory → Enter Stock -5 &amp; Purchase Limit 999 → Save.</span>
              <span><strong>Actual:</strong> Stock clamped to 0 (Out of Stock), yet Purchase Limit 999 saved with zero cross-field validation error.</span>
            </div>
          </div>

          <div class="proof-card">
            <div class="proof-card-head">
              <span class="proof-id">SAAS MERCHANT #101–103</span>
              <span class="proof-badge critical">Blocker Repro</span>
            </div>
            <div class="proof-title">Operating Hours — Infinite "Saving..." hang &amp; overlapping/inverted slots</div>
            <div class="proof-rows">
              <span><strong>Actual:</strong> Update stalled on "Saving..." indefinitely; duplicate 08:00–20:00 slots and start-after-end times (14:00 to 12:00) were saved without inline guard.</span>
            </div>
          </div>

          <div class="proof-card">
            <div class="proof-card-head">
              <span class="proof-id">SAAS MERCHANT #93 &amp; #100</span>
              <span class="proof-badge fail">Validation Gap</span>
            </div>
            <div class="proof-title">Negative Selling Price (-50) &amp; Coupon Per-Day vs Use-Limit bypass</div>
            <div class="proof-rows">
              <span><strong>Actual:</strong> Product creation accepted Selling Price -50 with no &gt; 0 validation; Coupon Per-Day Limit 5 &amp; Use Limit 9999 lacked cross-check rules.</span>
            </div>
          </div>

          <div class="proof-card">
            <div class="proof-card-head">
              <span class="proof-id">AI VOICE ASSISTANT #15–16</span>
              <span class="proof-badge fixed">Fixed &amp; Verified</span>
            </div>
            <div class="proof-title">Multilingual locale drift (English → Hindi/Arabic mismatch) &amp; Mic reset</div>
            <div class="proof-rows">
              <span><strong>Actual:</strong> Assistant replied in Hindi despite English preference, failed Arabic locale output (#16), and required manual mic re-enable after every turn (#15).</span>
            </div>
          </div>
        </div>
      `
    }
  };

  const storyModal = document.getElementById("storyModal");
  const storyIndex = document.getElementById("storyIndex");
  const storyTitle = document.getElementById("storyTitle");
  const storyBody = document.getElementById("storyBody");
  const closeStoryBtn = document.getElementById("closeStoryBtn");

  document.querySelectorAll(".open-story-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-project");
      const story = projectStories[id];
      if (!story) return;
      storyIndex.textContent = story.label;
      storyTitle.textContent = story.title;
      storyBody.innerHTML = story.html;
      storyBody.querySelectorAll(".proof-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          const target = tab.getAttribute("data-proof-pane");
          storyBody.querySelectorAll(".proof-tab").forEach((t) => t.classList.remove("active"));
          storyBody.querySelectorAll(".proof-pane").forEach((p) => {
            p.classList.toggle("active", p.getAttribute("data-proof-panel") === target);
          });
          tab.classList.add("active");
        });
      });
      storyModal.classList.add("open");
    });
  });

  closeStoryBtn.addEventListener("click", () => storyModal.classList.remove("open"));
  storyModal.addEventListener("click", (e) => {
    if (e.target === storyModal) storyModal.classList.remove("open");
  });

  // -------------------------------------------------------
  // 5. Direct Email Delivery (Contact Form + Visitor Popup)
  // -------------------------------------------------------
  const PORTFOLIO_EMAIL = "nchandel100@gmail.com";
  // Web3Forms access key for direct delivery to nchandel100@gmail.com
  const WEB3FORMS_ACCESS_KEY = "18eb68c9-3224-4805-97df-f02f07eed470";
  const LEAD_SUBMITTED_KEY = "nk_portfolio_lead_submitted";
  const POPUP_DISMISSED_KEY = "nk_visitor_popup_dismissed";
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setFormStatus(statusEl, message, isError, mailtoHref) {
    if (!statusEl) return;
    statusEl.style.display = "block";
    statusEl.classList.toggle("error", Boolean(isError));
    statusEl.textContent = message;
    if (mailtoHref) {
      const link = document.createElement("a");
      link.href = mailtoHref;
      link.textContent = " Open email app instead";
      statusEl.appendChild(link);
    }
  }

  async function parseJsonSafe(res) {
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch {
      return { message: text ? text.slice(0, 140) : "Unexpected response (" + res.status + ")" };
    }
  }

  async function sendPortfolioEmail(payload) {
    const meta = {
      page: window.location.href,
      referrer: document.referrer || "Direct visit",
      submittedAt: new Date().toISOString()
    };

    if (WEB3FORMS_ACCESS_KEY) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: payload.subject,
          from_name: "Nitesh Portfolio",
          name: payload.name || "Portfolio Visitor",
          email: payload.email,
          replyto: payload.email,
          source: payload.source,
          message: payload.message,
          ...meta
        })
      });
      const data = await parseJsonSafe(res);
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Submission failed");
      }
      return data;
    }

    const formData = new FormData();
    formData.append("_subject", payload.subject);
    formData.append("_replyto", payload.email);
    formData.append("_template", "table");
    formData.append("_captcha", "false");
    formData.append("_url", window.location.href);
    formData.append("name", payload.name || "Portfolio Visitor");
    formData.append("email", payload.email);
    formData.append("message", payload.message);
    formData.append("source", payload.source);
    formData.append("page", meta.page);
    formData.append("referrer", meta.referrer);
    formData.append("submittedAt", meta.submittedAt);

    const res = await fetch("https://formsubmit.co/ajax/" + PORTFOLIO_EMAIL, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData
    });
    const data = await parseJsonSafe(res);
    if (!res.ok || (data.success !== true && data.success !== "true")) {
      throw new Error(data.message || "Submission failed (" + res.status + ")");
    }
    return data;
  }

  function formatSubmitError(err) {
    const detail = err && err.message ? err.message.trim() : "";
    if (/activation/i.test(detail)) {
      return (
        "One-time setup needed: check " +
        PORTFOLIO_EMAIL +
        " (and Spam) for FormSubmit's 'Activate Form' link, or"
      );
    }
    if (/web server|referer|origin/i.test(detail)) {
      return "Direct sending requires a live http(s) URL. Please try again on the hosted site or";
    }
    if (/failed to fetch|networkerror|load failed/i.test(detail)) {
      return "Network or ad-blocker blocked direct send. Please try again or";
    }
    return (detail ? detail + ". " : "Could not send directly right now. ") + "Please try again or";
  }

  async function submitPortfolioForm({
    form,
    submitBtn,
    statusEl,
    pendingText,
    successText,
    payload,
    mailtoFallback,
    onSuccess
  }) {
    if (window.location.protocol === "file:") {
      setFormStatus(
        statusEl,
        "Direct sending requires an http(s) site (not file://).",
        true,
        mailtoFallback
      );
      return;
    }

    submitBtn.disabled = true;
    setFormStatus(statusEl, pendingText, false);

    try {
      await sendPortfolioEmail(payload);
      try {
        localStorage.setItem(LEAD_SUBMITTED_KEY, "1");
      } catch {}
      form.reset();
      setFormStatus(statusEl, successText, false);
      if (typeof onSuccess === "function") onSuccess();
    } catch (err) {
      setFormStatus(statusEl, formatSubmitError(err), true, mailtoFallback);
    } finally {
      submitBtn.disabled = false;
    }
  }

  const contactModal = document.getElementById("contactModal");
  const openContactBtn = document.getElementById("openContactBtn");
  const closeContactBtn = document.getElementById("closeContactBtn");
  const contactForm = document.getElementById("contactForm");
  const contactSubmitBtn = document.getElementById("contactSubmitBtn");
  const contactStatus = document.getElementById("contactFormStatus");
  const copyEmailBtn = document.getElementById("copyEmailBtn");

  const visitorModal = document.getElementById("visitorModal");
  const closeVisitorBtn = document.getElementById("closeVisitorBtn");
  const skipVisitorBtn = document.getElementById("skipVisitorBtn");
  const visitorForm = document.getElementById("visitorForm");
  const visitorSubmitBtn = document.getElementById("visitorSubmitBtn");
  const visitorStatus = document.getElementById("visitorFormStatus");
  const visitorIntentChips = document.querySelectorAll("#visitorIntentChips .intent-chip");
  let selectedVisitorIntent = "Hiring / QA Role";

  function dismissVisitorModal() {
    if (!visitorModal) return;
    visitorModal.classList.remove("open");
  }

  openContactBtn.addEventListener("click", () => contactModal.classList.add("open"));
  closeContactBtn.addEventListener("click", () => contactModal.classList.remove("open"));
  contactModal.addEventListener("click", (e) => {
    if (e.target === contactModal) contactModal.classList.remove("open");
  });

  if (visitorModal) {
    closeVisitorBtn.addEventListener("click", dismissVisitorModal);
    skipVisitorBtn.addEventListener("click", dismissVisitorModal);
    visitorModal.addEventListener("click", (e) => {
      if (e.target === visitorModal) dismissVisitorModal();
    });

    visitorIntentChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        selectedVisitorIntent = chip.getAttribute("data-intent") || "Hiring / QA Role";
        visitorIntentChips.forEach((c) => {
          const isCurrent = c === chip;
          c.classList.toggle("active", isCurrent);
          c.setAttribute("aria-checked", String(isCurrent));
        });
      });
    });

    // Always show Contact / Quick Connect popup on every portfolio URL open
    setTimeout(() => {
      if (
        !storyModal.classList.contains("open") &&
        !contactModal.classList.contains("open")
      ) {
        visitorModal.classList.add("open");
      }
    }, 1200);

    visitorForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const email = document.getElementById("visitorEmail").value.trim();
      const name = document.getElementById("visitorName").value.trim();
      const note = document.getElementById("visitorNote")?.value.trim() || "";

      if (!EMAIL_REGEX.test(email)) {
        setFormStatus(visitorStatus, "Please enter a valid email address.", true);
        return;
      }

      const fallbackSubject = encodeURIComponent(
        `[${selectedVisitorIntent}] Portfolio Connect` + (name ? " - " + name : "")
      );
      const fallbackBody = encodeURIComponent(
        `Topic: ${selectedVisitorIntent}\nVisitor Email: ${email}` +
          (name ? `\nName/Company: ${name}` : "") +
          (note ? `\nNote: ${note}` : "")
      );
      const mailtoFallback =
        "mailto:" + PORTFOLIO_EMAIL + "?subject=" + fallbackSubject + "&body=" + fallbackBody;

      await submitPortfolioForm({
        form: visitorForm,
        submitBtn: visitorSubmitBtn,
        statusEl: visitorStatus,
        pendingText: "Sending your details...",
        successText: "Thanks! Your details have been sent to Nitesh. I'll reply within 24 hours.",
        payload: {
          subject: `[${selectedVisitorIntent}] Portfolio Visitor: ${email}`,
          name: name || "Portfolio Visitor",
          email,
          message:
            `Topic: ${selectedVisitorIntent}\n` +
            (note
              ? `Note: ${note}`
              : "A visitor viewed your portfolio and shared their email so you can reach out."),
          source: "Visitor Quick Connect Popup"
        },
        mailtoFallback,
        onSuccess: () => setTimeout(() => visitorModal.classList.remove("open"), 1800)
      });
    });
  }

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const message = document.getElementById("senderMessage").value.trim();
    if (!name || !email || !message) {
      setFormStatus(contactStatus, "Please fill in your name, email, and message.", true);
      return;
    }
    if (!EMAIL_REGEX.test(email)) {
      setFormStatus(contactStatus, "Please enter a valid email address.", true);
      return;
    }

    const subject = encodeURIComponent("Portfolio Inquiry from " + name);
    const body = encodeURIComponent(
      "Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message
    );
    const mailtoFallback = "mailto:" + PORTFOLIO_EMAIL + "?subject=" + subject + "&body=" + body;

    await submitPortfolioForm({
      form: contactForm,
      submitBtn: contactSubmitBtn,
      statusEl: contactStatus,
      pendingText: "Sending message...",
      successText: "Message sent! Nitesh received your email and will reply shortly.",
      payload: {
        subject: "Portfolio Inquiry from " + name,
        name,
        email,
        message,
        source: "Contact Modal Form"
      },
      mailtoFallback
    });
  });

  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.getAttribute("data-email");
    try {
      await navigator.clipboard.writeText(email);
      const original = copyEmailBtn.textContent;
      copyEmailBtn.textContent = "Copied!";
      setTimeout(() => (copyEmailBtn.textContent = original), 1600);
    } catch {
      window.location.href = "mailto:" + email;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      storyModal.classList.remove("open");
      contactModal.classList.remove("open");
      if (visitorModal && visitorModal.classList.contains("open")) {
        dismissVisitorModal();
      }
    }
  });

  // -------------------------------------------------------
  // 6. Project Swipe Sliders (3-second delay + touch/drag)
  // -------------------------------------------------------
  function initProjectSlider(slider) {
    const slidesTrack = slider.querySelector(".project-slides");
    const prevBtn = slider.querySelector(".slider-btn.prev");
    const nextBtn = slider.querySelector(".slider-btn.next");
    const dots = slider.querySelectorAll(".slider-dot");
    if (!slidesTrack || dots.length === 0) return;

    let slideIdx = 0;
    const totalSlides = dots.length;
    let autoTimer = null;
    let dragStartX = null;

    function goToSlide(idx) {
      slideIdx = (idx + totalSlides) % totalSlides;
      slidesTrack.style.transform = "translateX(-" + slideIdx * 100 + "%)";
      dots.forEach((dot, i) => dot.classList.toggle("active", i === slideIdx));
    }

    function resetAutoSlide() {
      if (autoTimer) clearInterval(autoTimer);
      autoTimer = setInterval(() => goToSlide(slideIdx + 1), 3000);
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        goToSlide(slideIdx - 1);
        resetAutoSlide();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        goToSlide(slideIdx + 1);
        resetAutoSlide();
      });
    }

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        goToSlide(i);
        resetAutoSlide();
      });
    });

    slider.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      dragStartX = e.clientX;
    });

    slider.addEventListener("pointerup", (e) => {
      if (dragStartX === null) return;
      const diff = e.clientX - dragStartX;
      dragStartX = null;
      if (Math.abs(diff) > 35) {
        goToSlide(diff < 0 ? slideIdx + 1 : slideIdx - 1);
        resetAutoSlide();
      }
    });

    slider.addEventListener("pointercancel", () => {
      dragStartX = null;
    });

    slider.addEventListener("mouseenter", () => {
      if (autoTimer) clearInterval(autoTimer);
    });

    slider.addEventListener("mouseleave", resetAutoSlide);

    resetAutoSlide();
  }

  document.querySelectorAll("[data-project-slider]").forEach(initProjectSlider);

  // Clone marquee icons once in JS so the seamless loop stays DRY
  const techTrack = document.getElementById("techMarqueeTrack");
  if (techTrack) {
    techTrack.innerHTML += techTrack.innerHTML;
  }
})();
