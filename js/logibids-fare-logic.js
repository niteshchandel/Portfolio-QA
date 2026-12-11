(() => {
  "use strict";

  // -------------------------------------------------------
  // 0. Navigation & Year
  // -------------------------------------------------------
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

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Shared helpers
  const fmt = (n) =>
    Number(n || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3
    });

  const numVal = (id) => {
    const el = document.getElementById(id);
    if (!el) return 0;
    const v = parseFloat(el.value);
    return Number.isFinite(v) ? v : 0;
  };

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  // -------------------------------------------------------
  // 1. IMMEDIATE RIDE FARE CALCULATOR
  // -------------------------------------------------------
  function immBreakdownFor(amount, spTaxRate, commissionRate, platformTaxRate) {
    const spTax = (spTaxRate / 100) * amount;
    const commission = (commissionRate / 100) * amount;
    const tax = (platformTaxRate / 100) * commission;
    const total = amount + spTax + commission + tax;
    return { amount, spTax, commission, tax, total };
  }

  function updateImmWaitingCharge() {
    const waitingSeconds = numVal("immWaitingSeconds");
    const waitInterval = numVal("immWaitInterval");
    const waitRate = numVal("immWaitRate");
    const waitingCharge = waitInterval > 0 ? (waitingSeconds / waitInterval) * waitRate : 0;
    const waitingInput = document.getElementById("immWaiting");
    if (waitingInput) waitingInput.value = Number(waitingCharge.toFixed(3));
    calculateImmediateRide();
  }

  function updateImmFinalDuration() {
    const duration = numVal("immDuration");
    const trafficDuration = numVal("immTrafficDuration");
    const finalEl = document.getElementById("immFinalDuration");
    if (finalEl) finalEl.value = Math.ceil(duration + trafficDuration);
    calculateImmediateRide();
  }

  function calculateImmediateRide() {
    const baseFare = numVal("immBaseFare");
    const perKm = numVal("immPerKm");
    const perMin = numVal("immPerMin");
    const distance = numVal("immDistance");
    const finalDuration = numVal("immFinalDuration");
    const waiting = numVal("immWaiting");
    const surgePct = numVal("immSurgePct");
    const spTaxRate = numVal("immSpTax");
    const commissionRate = numVal("immCommission");
    const platformTaxRate = numVal("immPlatformTax");
    const loyaltyPoints = numVal("immLoyalty");

    const tripFareBase = baseFare + perKm * distance + perMin * finalDuration;
    const surgeBase = (surgePct / 100) * tripFareBase;
    const waitBase = waiting;

    const trip = immBreakdownFor(tripFareBase, spTaxRate, commissionRate, platformTaxRate);
    const surge = immBreakdownFor(surgeBase, spTaxRate, commissionRate, platformTaxRate);
    const wait = immBreakdownFor(waitBase, spTaxRate, commissionRate, platformTaxRate);

    // Trip card
    setText("immTripTotal", fmt(trip.total));
    setText("immTripBase", fmt(trip.amount));
    setText("immTripSp", fmt(trip.spTax));
    setText("immTripComm", fmt(trip.commission));
    setText("immTripTax", fmt(trip.tax));
    setText("immTripFinal", fmt(trip.total));

    // Surge card
    setText("immSurgeTotal", fmt(surge.total));
    setText("immSurgeBase", fmt(surge.amount));
    setText("immSurgeSp", fmt(surge.spTax));
    setText("immSurgeComm", fmt(surge.commission));
    setText("immSurgeTax", fmt(surge.tax));
    setText("immSurgeFinal", fmt(surge.total));

    // Waiting card
    setText("immWaitTotal", fmt(wait.total));
    setText("immWaitBase", fmt(wait.amount));
    setText("immWaitSp", fmt(wait.spTax));
    setText("immWaitComm", fmt(wait.commission));
    setText("immWaitTax", fmt(wait.tax));
    setText("immWaitFinal", fmt(wait.total));

    // Grand total
    const grandTotalBeforeLoyalty = trip.total + surge.total + wait.total;
    const grandTotal = Math.max(0, grandTotalBeforeLoyalty - loyaltyPoints);
    setText("immGrandTotal", fmt(grandTotal));
    setText("immGrandTrip", fmt(trip.total));
    setText("immGrandSurge", fmt(surge.total));
    setText("immGrandWait", fmt(wait.total));
    setText("immGrandLoyalty", "− " + fmt(loyaltyPoints));
    setText("immGrandFinal", fmt(grandTotal));
  }

  ["immDuration", "immTrafficDuration"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", updateImmFinalDuration);
  });
  ["immWaitingSeconds", "immWaitInterval", "immWaitRate"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", updateImmWaitingCharge);
  });
  [
    "immBaseFare",
    "immPerKm",
    "immPerMin",
    "immDistance",
    "immWaiting",
    "immSurgePct",
    "immSpTax",
    "immCommission",
    "immPlatformTax",
    "immLoyalty"
  ].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", calculateImmediateRide);
  });

  const immPresetDefaultBtn = document.getElementById("immPresetDefault");
  const immPresetQaBtn = document.getElementById("immPresetQa");

  function applyImmPreset(preset, activeBtn, otherBtn) {
    Object.entries(preset).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.value = val;
    });
    activeBtn?.classList.add("active");
    otherBtn?.classList.remove("active");
    updateImmFinalDuration();
    updateImmWaitingCharge();
  }

  immPresetDefaultBtn?.addEventListener("click", () => {
    applyImmPreset(
      {
        immBaseFare: 200,
        immPerKm: 22,
        immPerMin: 10,
        immDistance: 1.188,
        immDuration: 4,
        immTrafficDuration: 0,
        immWaitingSeconds: 60,
        immWaitInterval: 60,
        immWaitRate: 10,
        immSurgePct: 10,
        immSpTax: 10,
        immCommission: 10,
        immPlatformTax: 10,
        immLoyalty: 0
      },
      immPresetDefaultBtn,
      immPresetQaBtn
    );
  });

  immPresetQaBtn?.addEventListener("click", () => {
    applyImmPreset(
      {
        immBaseFare: 100,
        immPerKm: 20,
        immPerMin: 10,
        immDistance: 4.269,
        immDuration: 13,
        immTrafficDuration: 0,
        immWaitingSeconds: 60,
        immWaitInterval: 60,
        immWaitRate: 10,
        immSurgePct: 10,
        immSpTax: 10,
        immCommission: 10,
        immPlatformTax: 10,
        immLoyalty: 0
      },
      immPresetQaBtn,
      immPresetDefaultBtn
    );
  });

  updateImmFinalDuration();
  updateImmWaitingCharge();

  // -------------------------------------------------------
  // 2. SHARED RIDE FARE SIMULATOR
  // -------------------------------------------------------
  const SR_CONFIG_KEYS = [
    "srBaseFare",
    "srPerKmRate",
    "srPerMinRate",
    "srMultiplier",
    "srFixedCharge",
    "srVehicleMultiplier",
    "srVehicleFixedCharge",
    "srCommission",
    "srPlatformTax",
    "srSpTax"
  ];

  function saveSharedConfig() {
    const cfg = {};
    SR_CONFIG_KEYS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) cfg[id] = el.value;
    });
    try {
      localStorage.setItem("logibidsShareConfig", JSON.stringify(cfg));
    } catch {
      // Ignore storage quota / privacy errors
    }
  }

  function loadSharedConfig() {
    try {
      const saved = localStorage.getItem("logibidsShareConfig");
      if (!saved) return;
      const cfg = JSON.parse(saved);
      SR_CONFIG_KEYS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && cfg[id] !== undefined) el.value = cfg[id];
      });
    } catch {
      // Ignore parse errors
    }
  }

  SR_CONFIG_KEYS.forEach((id) => {
    document.getElementById(id)?.addEventListener("input", () => {
      saveSharedConfig();
      calculateSharedRide();
    });
  });

  const srUsersContainer = document.getElementById("srUsersContainer");
  let srUserCounter = 0;

  function updateSharedUserNumbers() {
    if (!srUsersContainer) return;
    const cards = srUsersContainer.querySelectorAll(".sr-user-card");
    cards.forEach((card, index) => {
      const idx = index + 1;
      const title = card.querySelector(".sr-user-title");
      const badge = card.querySelector(".seat-badge");
      if (title) title.textContent = `Passenger ${idx}`;
      if (badge) badge.textContent = String(idx);
    });
    srUserCounter = cards.length;
  }

  function addSharedUser(defaults = {}) {
    if (!srUsersContainer) return;
    srUserCounter += 1;
    const card = document.createElement("div");
    card.className = "sr-user-card";
    const nameVal = escapeHtml(defaults.name ?? `Passenger ${srUserCounter}`);
    const distVal = defaults.distance ?? 2000;
    const durVal = defaults.duration ?? 300;
    const trafVal = defaults.traffic ?? 0;
    const cancelVal = defaults.cancel ?? 0;
    const loyaltyChecked = defaults.loyalty ? "checked" : "";

    card.innerHTML = `
      <div class="sr-user-top">
        <div class="sr-user-title-wrap">
          <span class="seat-badge">${srUserCounter}</span>
          <strong class="sr-user-title">Passenger ${srUserCounter}</strong>
        </div>
        <button type="button" class="sr-delete-btn" title="Remove passenger" aria-label="Remove passenger">✕</button>
      </div>
      <div class="sr-user-grid">
        <div class="field">
          <label>Name</label>
          <input type="text" class="sr-name" value="${nameVal}" placeholder="Passenger name" />
        </div>
        <div class="field">
          <label>Distance (meters)</label>
          <input type="number" class="sr-distance" value="${distVal}" min="0" step="1" />
        </div>
        <div class="field">
          <label>Duration (seconds)</label>
          <input type="number" class="sr-duration" value="${durVal}" min="0" step="1" />
        </div>
        <div class="field">
          <label>Traffic (seconds)</label>
          <input type="number" class="sr-traffic" value="${trafVal}" min="0" step="1" />
        </div>
        <div class="field">
          <label>Cancel Fee</label>
          <input type="number" class="sr-cancel" value="${cancelVal}" min="0" step="0.01" />
        </div>
        <div class="field sr-loyalty-field">
          <label>Loyalty (50% Comm.)</label>
          <label class="sr-check-wrap">
            <input type="checkbox" class="sr-loyalty" ${loyaltyChecked} />
            <span>Redeem Loyalty</span>
          </label>
        </div>
      </div>
    `;

    card.querySelector(".sr-delete-btn")?.addEventListener("click", () => {
      card.remove();
      updateSharedUserNumbers();
      calculateSharedRide();
    });

    card.querySelectorAll("input").forEach((inp) => {
      inp.addEventListener("input", calculateSharedRide);
      inp.addEventListener("change", calculateSharedRide);
    });

    srUsersContainer.appendChild(card);
    updateSharedUserNumbers();
  }

  function calculateSharedSegments(users, baseFare, perKm, perMin) {
    const sorted = [...users].sort((a, b) => a.distance - b.distance);
    const fareMap = {};
    sorted.forEach((u) => {
      fareMap[u.id] = 0;
    });

    let prevDist = 0;
    let prevDur = 0;
    let remaining = [...sorted];

    const baseShare = baseFare / sorted.length;
    remaining.forEach((u) => {
      fareMap[u.id] += baseShare;
    });

    for (let i = 0; i < sorted.length; i += 1) {
      const u = sorted[i];

      const segDist = u.distance / 1000 - prevDist;
      if (segDist > 0) {
        const segFare = segDist * perKm;
        const split = segFare / remaining.length;
        remaining.forEach((r) => {
          fareMap[r.id] += split;
        });
      }

      const segDur = Math.ceil(u.duration / 60) - prevDur;
      if (segDur > 0) {
        const segFare = segDur * perMin;
        const split = segFare / remaining.length;
        remaining.forEach((r) => {
          fareMap[r.id] += split;
        });
      }

      remaining = remaining.filter((r) => r.id !== u.id);
      prevDist = u.distance / 1000;
      prevDur = Math.ceil(u.duration / 60);
    }

    return { fareMap, sorted };
  }

  function calculateSharedRide() {
    const resultEl = document.getElementById("srResult");
    if (!srUsersContainer || !resultEl) return;

    saveSharedConfig();

    const baseFare = numVal("srBaseFare");
    const perKm = numVal("srPerKmRate");
    const perMin = numVal("srPerMinRate");
    const multiplier = numVal("srMultiplier");
    const fixed = numVal("srFixedCharge");
    const vehicleMul = numVal("srVehicleMultiplier");
    const vehicleFix = numVal("srVehicleFixedCharge");
    const commissionRate = numVal("srCommission") / 100;
    const platformTaxRate = numVal("srPlatformTax") / 100;
    const spTaxRate = numVal("srSpTax") / 100;

    const cards = srUsersContainer.querySelectorAll(".sr-user-card");
    const users = [];
    cards.forEach((c, i) => {
      const rawName = c.querySelector(".sr-name")?.value.trim();
      users.push({
        id: i + 1,
        name: rawName || `Passenger ${i + 1}`,
        distance: parseFloat(c.querySelector(".sr-distance")?.value) || 0,
        duration: parseFloat(c.querySelector(".sr-duration")?.value) || 0,
        traffic: parseFloat(c.querySelector(".sr-traffic")?.value) || 0,
        cancel: parseFloat(c.querySelector(".sr-cancel")?.value) || 0,
        loyalty: Boolean(c.querySelector(".sr-loyalty")?.checked)
      });
    });

    if (users.length === 0) {
      resultEl.innerHTML = `<div class="sr-empty">Add at least one passenger above to compute the shared fare split.</div>`;
      return;
    }

    const { fareMap, sorted } = calculateSharedSegments(users, baseFare, perKm, perMin);

    const maxDist = Math.max(...users.map((u) => u.distance / 1000));
    const maxDur = Math.max(...users.map((u) => Math.ceil(u.duration / 60)));
    const maxTraffic = Math.max(...users.map((u) => Math.ceil(u.traffic / 60)));

    const baseCommissionFare = baseFare + maxDist * perKm + maxDur * perMin;
    const trafficCommission = maxTraffic * perMin;
    const surgeCommission =
      (baseCommissionFare * multiplier) / 100 +
      fixed +
      (baseCommissionFare * vehicleMul) / 100 +
      vehicleFix;

    const commissionBase = baseCommissionFare + trafficCommission + surgeCommission;
    const commissionTotal = commissionBase * commissionRate;
    const perUserCommission = commissionTotal / users.length;

    let totalCollected = 0;
    const rowsHtml = sorted
      .map((u, idx) => {
        const ride = fareMap[u.id];
        const traffic = Math.ceil(u.traffic / 60) * perMin;
        const surge =
          (ride * multiplier) / 100 + fixed + (ride * vehicleMul) / 100 + vehicleFix;
        const amount = ride + traffic + surge;
        const platformTax = perUserCommission * platformTaxRate;
        const spTax = amount * spTaxRate;
        const loyaltyDiscount = u.loyalty ? perUserCommission * 0.5 : 0;
        const total = amount + perUserCommission + platformTax + spTax + u.cancel - loyaltyDiscount;
        totalCollected += total;

        return `
          <tr>
            <td><strong>${escapeHtml(u.name)}</strong><br><small style="color:var(--subtle);font-family:var(--font-mono);">Drop #${idx + 1} · ${(u.distance / 1000).toFixed(2)} km · ${Math.ceil(u.duration / 60)} min</small></td>
            <td>${ride.toFixed(3)}</td>
            <td>${traffic.toFixed(3)}</td>
            <td>${surge.toFixed(3)}</td>
            <td>${perUserCommission.toFixed(3)}</td>
            <td>${platformTax.toFixed(3)}</td>
            <td>${spTax.toFixed(3)}</td>
            <td>${u.cancel.toFixed(3)}</td>
            <td>${loyaltyDiscount.toFixed(3)}</td>
            <td><strong class="sr-row-total">${total.toFixed(3)}</strong></td>
          </tr>
        `;
      })
      .join("");

    resultEl.innerHTML = `
      <div class="tc-table-wrap">
        <div class="tc-table-header">
          <h4>Fare Split Receipt (Sorted by Drop-off Distance)</h4>
          <span>Max Route: ${maxDist.toFixed(2)} km · ${maxDur} min · Total Commission Pool: ${commissionTotal.toFixed(3)}</span>
        </div>
        <div class="table-scroll">
          <table class="tc-table sr-receipt-table">
            <thead>
              <tr>
                <th>Passenger</th>
                <th>Ride Share</th>
                <th>Traffic</th>
                <th>Surge</th>
                <th>Comm. Share</th>
                <th>Platform Tax</th>
                <th>SP Tax</th>
                <th>Cancel Fee</th>
                <th>Loyalty (−)</th>
                <th>Total Payable</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
      <div class="sr-summary-bar">
        <span>Total Commission Pool: <strong>${commissionTotal.toFixed(3)}</strong> (${perUserCommission.toFixed(3)} / rider)</span>
        <span>Combined Rider Totals: <strong>${totalCollected.toFixed(3)}</strong></span>
      </div>
    `;
  }

  function loadDefaultSharedPassengers() {
    if (!srUsersContainer) return;
    srUsersContainer.innerHTML = "";
    srUserCounter = 0;
    addSharedUser({ name: "Rider A (Drops 1st)", distance: 2000, duration: 300, traffic: 60, cancel: 0, loyalty: false });
    addSharedUser({ name: "Rider B (Solo Tail)", distance: 5000, duration: 720, traffic: 120, cancel: 0, loyalty: true });
    calculateSharedRide();
  }

  document.getElementById("srAddUserBtn")?.addEventListener("click", () => {
    addSharedUser({ name: `Passenger ${srUserCounter + 1}`, distance: 3000, duration: 480, traffic: 0, cancel: 0, loyalty: false });
    calculateSharedRide();
  });
  document.getElementById("srResetSampleBtn")?.addEventListener("click", loadDefaultSharedPassengers);
  document.getElementById("srCalcBtn")?.addEventListener("click", calculateSharedRide);

  loadSharedConfig();
  loadDefaultSharedPassengers();

  // -------------------------------------------------------
  // 3. DROP FARE CALCULATOR (SINGLE VS MULTI)
  // -------------------------------------------------------
  function handleDropTripTypeChange() {
    const tripType = document.getElementById("dfTripType")?.value || "single";
    const firstDropInput = document.getElementById("dfFirstDropDistance");
    const totalDistance = numVal("dfTotalDistance");
    const baseCoverageKm = numVal("dfBaseCoverageKm");
    const hint = document.getElementById("dfTripTypeHint");
    if (!firstDropInput) return;

    if (tripType === "single") {
      firstDropInput.value = Math.min(totalDistance, baseCoverageKm);
      firstDropInput.readOnly = true;
      firstDropInput.classList.add("calc-readonly");
      if (hint) {
        hint.textContent =
          "Single-drop: First Drop Distance locks to min(Total Distance, Base Coverage). Distance beyond Base Coverage km is billed at Extra Price (E).";
      }
    } else {
      firstDropInput.readOnly = false;
      firstDropInput.classList.remove("calc-readonly");
      if (hint) {
        hint.textContent =
          "Multi-drop: enter First Drop Distance manually. Extra Distance (TD − D1) is billed at combined rate (Extra + Drop-off).";
      }
    }
    calculateDropFare();
  }

  function handleDropTotalDistanceChange() {
    const tripType = document.getElementById("dfTripType")?.value || "single";
    if (tripType === "single") {
      const totalDistance = numVal("dfTotalDistance");
      const baseCoverageKm = numVal("dfBaseCoverageKm");
      const firstDropInput = document.getElementById("dfFirstDropDistance");
      if (firstDropInput) firstDropInput.value = Math.min(totalDistance, baseCoverageKm);
    }
    calculateDropFare();
  }

  function calculateDropFare() {
    const basePrice = numVal("dfBasePrice");
    const totalDistance = numVal("dfTotalDistance");
    const firstDropDistance = numVal("dfFirstDropDistance");
    const extraPrice = numVal("dfExtraPrice");
    const dropOffPrice = numVal("dfDropOffPrice");
    const commissionRate = numVal("dfCommissionRate");
    const spTaxRate = numVal("dfSpTaxRate");
    const platformTaxRate = numVal("dfPlatformTaxRate");
    const tripType = document.getElementById("dfTripType")?.value || "single";

    const extraDistance = totalDistance - firstDropDistance;
    const combinedRate = tripType === "single" ? extraPrice : extraPrice + dropOffPrice;
    const extraAmount = extraDistance * combinedRate;
    const subtotal = basePrice + extraAmount;
    const commissionAmount = subtotal * (commissionRate / 100);
    const totalAmount = subtotal + commissionAmount;

    const spTax = subtotal * (spTaxRate / 100);
    const platformTax = commissionAmount * (platformTaxRate / 100);
    const grandTotal = totalAmount + spTax + platformTax;

    setText("dfTotalAmount", fmt(totalAmount));
    setText("dfOutBase", fmt(basePrice));
    setText("dfOutExtraDist", fmt(extraDistance));
    setText("dfOutRate", fmt(combinedRate));
    setText("dfOutExtraAmt", fmt(extraAmount));
    setText("dfOutSubtotal", fmt(subtotal));
    setText("dfOutCommission", fmt(commissionAmount));
    setText("dfOutFinal", fmt(totalAmount));

    setText("dfGrandTotal", fmt(grandTotal));
    setText("dfTaxTotalAmount", fmt(subtotal));
    setText("dfOutSpTax", fmt(spTax));
    setText("dfOutPlatformTax", fmt(platformTax));
    setText("dfOutGrandFinal", fmt(grandTotal));
  }

  document.getElementById("dfTripType")?.addEventListener("change", handleDropTripTypeChange);
  ["dfTotalDistance", "dfBaseCoverageKm"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", handleDropTotalDistanceChange);
  });
  [
    "dfBasePrice",
    "dfFirstDropDistance",
    "dfExtraPrice",
    "dfDropOffPrice",
    "dfCommissionRate",
    "dfSpTaxRate",
    "dfPlatformTaxRate"
  ].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", calculateDropFare);
  });

  handleDropTripTypeChange();

  // -------------------------------------------------------
  // 4. BIDDING FLOW CALCULATOR
  // -------------------------------------------------------
  function calculateBiddingFlow() {
    const bidAmount = numVal("bfBidAmount");
    const spTaxRate = numVal("bfSpTaxRate");
    const commissionRate = numVal("bfCommissionRate");
    const logibidsTaxRate = numVal("bfLogibidsTaxRate");
    const loyaltyPoints = numVal("bfLoyaltyPoints");

    // Pay To Service Provider
    const spTax = (spTaxRate / 100) * bidAmount;
    const spTotal = bidAmount + spTax;

    // LogiBids Service Charge
    const commission = (commissionRate / 100) * bidAmount;
    const commissionTax = (logibidsTaxRate / 100) * commission;
    const serviceTotal = commission + commissionTax;

    // User Payable
    const userTax = (spTaxRate / 100) * bidAmount;
    const userTotalBeforeLoyalty = bidAmount + userTax + commission + commissionTax;
    const userTotal = Math.max(0, userTotalBeforeLoyalty - loyaltyPoints);

    setText("bfSpTotal", fmt(spTotal));
    setText("bfSpSeesLine", "SP Sees: ₹" + fmt(spTotal));
    setText("bfSpBid", fmt(bidAmount));
    setText("bfSpTax", fmt(spTax));
    setText("bfSpFinal", fmt(spTotal));

    setText("bfServiceTotal", fmt(serviceTotal));
    setText("bfServiceComm", fmt(commission));
    setText("bfServiceTax", fmt(commissionTax));
    setText("bfServiceFinal", fmt(serviceTotal));

    setText("bfUserTotal", fmt(userTotal));
    setText("bfUserBid", fmt(bidAmount));
    setText("bfUserTax", fmt(userTax));
    setText("bfUserComm", fmt(commission));
    setText("bfUserCommTax", fmt(commissionTax));
    setText("bfUserLoyalty", "− " + fmt(loyaltyPoints));
    setText("bfUserFinal", fmt(userTotal));
  }

  ["bfBidAmount", "bfSpTaxRate", "bfCommissionRate", "bfLogibidsTaxRate", "bfLoyaltyPoints"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", calculateBiddingFlow);
  });

  calculateBiddingFlow();
})();
