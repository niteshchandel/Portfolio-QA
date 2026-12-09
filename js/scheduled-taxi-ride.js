(() => {
  "use strict";

  // 1. Mobile Navigation Toggle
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

  // 2. Feature 1: Interactive Scheduled Ride Future Date Validator
  const schedDate = document.getElementById("schedDate");
  const schedTime = document.getElementById("schedTime");
  const validateScheduleBtn = document.getElementById("validateScheduleBtn");
  const testPastDateBtn = document.getElementById("testPastDateBtn");
  const scheduleFeedback = document.getElementById("scheduleFeedback");

  const formatYMD = (dateObj) => {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  const validateSchedule = () => {
    if (!schedDate || !schedTime || !scheduleFeedback) return;
    const dateVal = schedDate.value;
    const timeVal = schedTime.value || "12:00";
    if (!dateVal) {
      scheduleFeedback.className = "sim-feedback error";
      scheduleFeedback.textContent = "Validation Blocked: Please select a scheduled pickup date and time.";
      return;
    }
    const chosen = new Date(`${dateVal}T${timeVal}:00`);
    const now = new Date();
    if (chosen <= now) {
      scheduleFeedback.className = "sim-feedback error";
      scheduleFeedback.textContent =
        "Validation Error: Past date/time selected. Scheduled taxi rides require a future date and time.";
    } else {
      scheduleFeedback.className = "sim-feedback success";
      scheduleFeedback.textContent =
        `Valid Future Booking (${dateVal} at ${timeVal}): Request ready to broadcast to eligible nearby drivers within Admin radius.`;
    }
  };

  if (schedDate) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    schedDate.value = formatYMD(tomorrow);
    validateSchedule();
  }

  if (validateScheduleBtn) {
    validateScheduleBtn.addEventListener("click", validateSchedule);
  }

  if (testPastDateBtn && schedDate) {
    testPastDateBtn.addEventListener("click", () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      schedDate.value = formatYMD(yesterday);
      validateSchedule();
    });
  }

  // 3. Feature 2 & 5 Shared State: Driver Bidding + Payment Access Simulator
  const driversCatalog = {
    A: {
      code: "Driver A",
      name: "Priya Nair (Driver A)",
      phone: "+91-98765-41010",
      bid: 300,
      rating: "4.9 ★",
      vehicle: "Sedan · White",
      distance: "1.8 km away",
      note: "Chosen for top rating and Sedan comfort — higher than lowest bid (₹100)."
    },
    B: {
      code: "Driver B",
      name: "Ananya Verma (Driver B)",
      phone: "+91-98765-42020",
      bid: 200,
      rating: "4.7 ★",
      vehicle: "Compact · Silver",
      distance: "2.4 km away",
      note: "Chosen for balanced rating and mid-range fare — customer is not forced to pick ₹100."
    },
    C: {
      code: "Driver C",
      name: "Rohit Sharma (Driver C)",
      phone: "+91-98765-43030",
      bid: 100,
      rating: "4.4 ★",
      vehicle: "Hatchback · Blue",
      distance: "4.1 km away",
      note: "Lowest submitted bid (₹100) among all competing drivers."
    }
  };

  let selectedDriverKey = "B";
  let isPaymentCompleted = false;

  const bidCards = document.querySelectorAll(".bid-card");
  const bidSummaryPanel = document.getElementById("bidSummaryPanel");
  const beforePayBtn = document.getElementById("beforePayBtn");
  const afterPayBtn = document.getElementById("afterPayBtn");
  const accessBeforeCard = document.getElementById("accessBeforeCard");
  const accessAfterCard = document.getElementById("accessAfterCard");
  const ridePhoneSim = document.getElementById("ridePhoneSim");

  const renderBidSummary = () => {
    if (!bidSummaryPanel) return;
    const d = driversCatalog[selectedDriverKey];
    const isLowest = selectedDriverKey === "C";
    bidSummaryPanel.innerHTML = `
      <span class="proficiency-pill ${isLowest ? "modern" : "strong"}">
        ${isLowest ? "LOWEST BID SELECTED" : "PREFERENCE-BASED SELECTION"}
      </span>
      <h3>Selected: ${d.code} — ₹${d.bid}</h3>
      <p class="summary-driver-line">${d.name} · ${d.rating} · ${d.vehicle}</p>
      <p>${d.note}</p>
      <div class="bid-comparison-mini">
        <div><small>Driver A Bid</small><strong>₹300</strong></div>
        <div><small>Driver B Bid</small><strong>₹200</strong></div>
        <div><small>Driver C Bid</small><strong>₹100</strong></div>
      </div>
      <div class="summary-footer">
        <span>Payable Bid Locked: <strong>₹${d.bid}</strong></span>
        <a class="text-link" href="#payment-access">Test Payment Access →</a>
      </div>
    `;
  };

  const renderPaymentSimulator = () => {
    const d = driversCatalog[selectedDriverKey];

    if (beforePayBtn && afterPayBtn) {
      beforePayBtn.classList.toggle("active", !isPaymentCompleted);
      afterPayBtn.classList.toggle("active", isPaymentCompleted);
    }

    if (accessBeforeCard && accessAfterCard) {
      accessBeforeCard.classList.toggle("highlight-state", !isPaymentCompleted);
      accessAfterCard.classList.toggle("highlight-state", isPaymentCompleted);
    }

    if (!ridePhoneSim) return;

    ridePhoneSim.innerHTML = `
      <div class="phone-top-bar">
        <span>${isPaymentCompleted ? "PAYMENT CONFIRMED · ₹" + d.bid : "AWAITING PAYMENT · ₹" + d.bid}</span>
        <span class="pay-state-dot ${isPaymentCompleted ? "paid" : "pending"}">
          ${isPaymentCompleted ? "PAID" : "UNPAID"}
        </span>
      </div>

      <div class="phone-driver-card">
        <div>
          <small>SELECTED DRIVER</small>
          <h4>${d.name}</h4>
          <p class="phone-number-line">Phone: <strong>${d.phone}</strong> <span class="visible-tag">Visible Before &amp; After Payment</span></p>
        </div>
        <div class="phone-bid-tag">₹${d.bid}</div>
      </div>

      <div class="phone-comm-actions">
        <button class="comm-btn ${isPaymentCompleted ? "unlocked" : "locked"}" type="button" ${isPaymentCompleted ? "" : "disabled"}>
          <span>${isPaymentCompleted ? "💬 Chat with Driver (Unlocked)" : "🔒 Chat Restricted Before Payment"}</span>
        </button>
        <button class="comm-btn ${isPaymentCompleted ? "unlocked" : "locked"}" type="button" ${isPaymentCompleted ? "" : "disabled"}>
          <span>${isPaymentCompleted ? "📞 Call " + d.code + " (Unlocked)" : "🔒 Call Restricted Before Payment"}</span>
        </button>
      </div>

      <div class="tracking-stage ${isPaymentCompleted ? "unlocked" : "locked"}">
        ${
          isPaymentCompleted
            ? `
            <div class="tracking-head">
              <strong>Live Driver Tracking Active</strong>
              <span>ETA to Pickup: 6 mins (${d.distance})</span>
            </div>
            <svg class="tracking-map-svg" viewBox="0 0 360 130" role="img" aria-label="Live driver tracking route towards customer pickup point">
              <path d="M 38 96 Q 125 28, 210 66 T 318 40" class="track-route-bg" />
              <path d="M 38 96 Q 125 28, 210 66 T 318 40" class="track-route-active" />
              <circle cx="318" cy="40" r="9" class="track-pickup-pulse" />
              <circle cx="318" cy="40" r="5" class="track-pickup-dot" />
              <text x="318" y="23" text-anchor="middle" class="track-label">PICKUP</text>
              <g class="driver-moving-marker">
                <circle cx="152" cy="52" r="9" class="track-driver-halo" />
                <circle cx="152" cy="52" r="5" class="track-driver-dot" />
                <text x="152" y="75" text-anchor="middle" class="track-label-cyan">${d.code.toUpperCase()} EN ROUTE</text>
              </g>
            </svg>
            <p class="tracking-caption">Customer can monitor ${d.code}'s real-time location approaching the pickup point.</p>
          `
            : `
            <div class="tracking-locked-box">
              <strong>🔒 Live Driver Tracking Locked</strong>
              <p>Complete payment of ₹${d.bid} to unlock in-app chat, calling, and real-time location tracking towards your pickup point.</p>
            </div>
          `
        }
      </div>

      <div class="phone-cta-foot">
        <button class="button ${isPaymentCompleted ? "button-ghost" : "button-primary"} btn-sm" type="button" id="phonePayToggleBtn">
          ${isPaymentCompleted ? "Reset to Before Payment" : "Simulate Successful Payment (₹" + d.bid + ")"}
        </button>
      </div>
    `;

    const inlinePayBtn = document.getElementById("phonePayToggleBtn");
    if (inlinePayBtn) {
      inlinePayBtn.addEventListener("click", () => {
        isPaymentCompleted = !isPaymentCompleted;
        renderPaymentSimulator();
      });
    }
  };

  bidCards.forEach((card) => {
    card.addEventListener("click", () => {
      selectedDriverKey = card.getAttribute("data-driver") || "B";
      bidCards.forEach((btn) => {
        const isSelected = btn === card;
        btn.classList.toggle("active", isSelected);
        btn.setAttribute("aria-checked", String(isSelected));
        const label = btn.querySelector(".bid-select-label");
        const key = btn.getAttribute("data-driver");
        if (label && key && driversCatalog[key]) {
          label.textContent = isSelected
            ? `Selected: ${driversCatalog[key].code} (₹${driversCatalog[key].bid})`
            : `Select ${driversCatalog[key].code} (₹${driversCatalog[key].bid})`;
        }
      });
      renderBidSummary();
      renderPaymentSimulator();
    });
  });

  if (beforePayBtn) {
    beforePayBtn.addEventListener("click", () => {
      isPaymentCompleted = false;
      renderPaymentSimulator();
    });
  }

  if (afterPayBtn) {
    afterPayBtn.addEventListener("click", () => {
      isPaymentCompleted = true;
      renderPaymentSimulator();
    });
  }

  renderBidSummary();
  renderPaymentSimulator();

  // 4. Features 3 & 4: Configurable Search Radius & Dynamic Driver Preferences Simulator
  const nearbyDrivers = [
    { id: "D1", label: "Driver A (Female)", gender: "female", distanceKm: 1.8, angleDeg: -35 },
    { id: "D2", label: "Driver B (Female)", gender: "female", distanceKm: 2.4, angleDeg: 135 },
    { id: "D3", label: "Driver C (Male)", gender: "male", distanceKm: 4.1, angleDeg: 38 },
    { id: "D4", label: "Driver D (Female)", gender: "female", distanceKm: 6.2, angleDeg: -140 },
    { id: "D5", label: "Driver E (Male)", gender: "male", distanceKm: 7.8, angleDeg: 95 },
    { id: "D6", label: "Driver F (Female)", gender: "female", distanceKm: 10.4, angleDeg: -82 }
  ];

  const radiusSlider = document.getElementById("radiusSlider");
  const radiusValueLabel = document.getElementById("radiusValueLabel");
  const adminPrefToggle = document.getElementById("adminPrefToggle");
  const customerPrefRow = document.getElementById("customerPrefRow");
  const customerFemaleToggle = document.getElementById("customerFemaleToggle");
  const customerPrefDisabledMsg = document.getElementById("customerPrefDisabledMsg");
  const activeRadiusCircle = document.getElementById("activeRadiusCircle");
  const activeRadiusText = document.getElementById("activeRadiusText");
  const radarDriversLayer = document.getElementById("radarDriversLayer");
  const eligibleDriverSummary = document.getElementById("eligibleDriverSummary");

  const updateRadarAndPreferences = () => {
    if (!radiusSlider || !radarDriversLayer || !activeRadiusCircle) return;
    const radiusKm = Number(radiusSlider.value);
    const adminPrefEnabled = adminPrefToggle ? adminPrefToggle.checked : true;
    const customerFemaleOnly = adminPrefEnabled && customerFemaleToggle ? customerFemaleToggle.checked : false;

    if (radiusValueLabel) radiusValueLabel.textContent = `${radiusKm} km`;
    if (customerPrefRow) customerPrefRow.hidden = !adminPrefEnabled;
    if (customerPrefDisabledMsg) customerPrefDisabledMsg.hidden = adminPrefEnabled;

    // Map 0..12 km to 0..175 px radius inside 420x420 SVG
    const pxPerKm = 175 / 12;
    const radiusPx = Math.round(radiusKm * pxPerKm);
    activeRadiusCircle.setAttribute("r", String(radiusPx));
    if (activeRadiusText) {
      activeRadiusText.setAttribute("y", String(Math.max(22, 210 - radiusPx - 8)));
      activeRadiusText.textContent = `Admin Radius: ${radiusKm} km`;
    }

    const eligibleList = [];
    const excludedPrefList = [];
    const outRadiusList = [];

    const svgNodes = nearbyDrivers
      .map((drv) => {
        const distPx = drv.distanceKm * pxPerKm;
        const rad = (drv.angleDeg * Math.PI) / 180;
        const cx = (210 + distPx * Math.cos(rad)).toFixed(1);
        const cy = (210 + distPx * Math.sin(rad)).toFixed(1);

        const withinRadius = drv.distanceKm <= radiusKm;
        const matchesPref = !customerFemaleOnly || drv.gender === "female";

        let statusClass = "driver-eligible";
        if (!withinRadius) {
          statusClass = "driver-outside";
          outRadiusList.push(drv);
        } else if (!matchesPref) {
          statusClass = "driver-pref-excluded";
          excludedPrefList.push(drv);
        } else {
          eligibleList.push(drv);
        }

        const labelY = Number(cy) > 365 ? Number(cy) - 14 : Number(cy) + 18;
        return `
          <g class="radar-driver-node ${statusClass}">
            <circle cx="${cx}" cy="${cy}" r="7" />
            <text x="${cx}" y="${labelY}" text-anchor="middle">${drv.id} · ${drv.distanceKm}km</text>
          </g>
        `;
      })
      .join("");

    radarDriversLayer.innerHTML = svgNodes;

    if (eligibleDriverSummary) {
      eligibleDriverSummary.innerHTML = `
        <div class="eligible-header">
          <strong>Dispatch Result: ${eligibleList.length} of ${nearbyDrivers.length} drivers receive request</strong>
          <span>${customerFemaleOnly ? "Filter: Female Drivers ≤ " + radiusKm + " km" : "Filter: All Drivers ≤ " + radiusKm + " km"}</span>
        </div>
        <div class="eligible-pills">
          ${
            eligibleList.length > 0
              ? eligibleList.map((d) => `<span class="ep-ok">✓ ${d.label} (${d.distanceKm} km)</span>`).join("")
              : `<span class="ep-none">No eligible drivers found within ${radiusKm} km</span>`
          }
          ${excludedPrefList.map((d) => `<span class="ep-pref">⊘ ${d.label} (Pref Excluded)</span>`).join("")}
          ${outRadiusList.map((d) => `<span class="ep-out">• ${d.label} (${d.distanceKm} km &gt; ${radiusKm} km)</span>`).join("")}
        </div>
      `;
    }
  };

  if (radiusSlider) radiusSlider.addEventListener("input", updateRadarAndPreferences);
  if (adminPrefToggle) adminPrefToggle.addEventListener("change", updateRadarAndPreferences);
  if (customerFemaleToggle) customerFemaleToggle.addEventListener("change", updateRadarAndPreferences);

  updateRadarAndPreferences();
})();
