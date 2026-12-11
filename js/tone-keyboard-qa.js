(() => {
  "use strict";

  // Mobile navigation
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

  // Interactive DCE Rule Evaluation Preview (mirrors documented scoring rules)
  const sentenceEl = document.getElementById("tkSentence");
  const contextEl = document.getElementById("tkContext");
  const languageEl = document.getElementById("tkLanguage");
  const sampleBtns = document.querySelectorAll("[data-tk-sample]");

  const SAMPLES = {
    neutral: "Thanks for sharing the update, I will review it shortly.",
    urgent: "NEED THIS SENT TODAY!! DO IT NOW!!",
    friction: "Why did you ignore my email again?! You always delay this!",
    pii: "My email is user@company.com and password is Secret123!"
  };

  function evaluateDcePreview() {
    if (!sentenceEl || !contextEl || !languageEl) return;
    const text = sentenceEl.value.trim();
    const selectedOpt = contextEl.options[contextEl.selectedIndex];
    const mult = parseFloat(selectedOpt?.getAttribute("data-mult") || "1.0");
    const context = contextEl.value;
    const language = languageEl.value;

    const hasEmailOrPassword =
      /[^\s@]+@[^\s@]+\.[^\s@]+/i.test(text) || /\bpassword\b/i.test(text);
    const wordCount = text ? text.split(/\s+/).filter(Boolean).length : 0;
    const tooShort = wordCount < 3 || text.length < 10;

    let rawScore = 0;
    const matched = [];

    if (/\b(wtf|damn|hell|stupid|idiot|crap)\b/i.test(text)) {
      rawScore += 5;
      matched.push("Profanity (+5)");
    }
    if (/\b(or else|last warning|trouble|fire you|regret)\b/i.test(text)) {
      rawScore += 5;
      matched.push("Threat/Ultimatum (+5)");
    }
    if (/\b(you always|you never|your fault|ignore|ignored)\b/i.test(text)) {
      rawScore += 4;
      matched.push("Accusation (+4)");
    }
    if (/\b(as i said|obviously|whatever|fine then|delay)\b/i.test(text)) {
      rawScore += 3;
      matched.push("Passive-Aggressive (+3)");
    }
    if (/\b(must|need this|do it now|immediately|asap|today)\b/i.test(text)) {
      rawScore += 2;
      matched.push("Urgency/Imperative (+2)");
    }
    const letters = text.replace(/[^a-zA-Z]/g, "");
    const upperCount = (text.match(/[A-Z]/g) || []).length;
    if ((letters.length >= 6 && upperCount / letters.length > 0.45) || /[!?]{2,}/.test(text)) {
      rawScore += 1;
      matched.push("Caps/Punctuation (+1)");
    }

    const weighted = rawScore * mult;
    let actionBadge = "HIDE";
    let decisionText = "Stay Silent (Score 0–2)";
    let gateStatus = "Passed";
    let blocked = false;

    if (hasEmailOrPassword) {
      blocked = true;
      gateStatus = "Blocked (PII / Credential Detected)";
      actionBadge = "BLOCKED";
      decisionText = "Privacy Gate — No API Call";
    } else if (tooShort) {
      blocked = true;
      gateStatus = "Blocked (SafetyFilter < Min Length)";
      actionBadge = "SILENT";
      decisionText = "SafetyFilter — Too Short";
    } else if (weighted >= 5) {
      actionBadge = "AUTO";
      decisionText = "Auto-Suggest Rewrite (5+)";
    } else if (weighted >= 3) {
      actionBadge = "SHOW";
      decisionText = "Offer Suggestion Chip (3–4)";
    }

    document.getElementById("tkActionBadge").textContent = actionBadge;
    document.getElementById("tkWeightedScore").textContent = weighted.toFixed(1);
    document.getElementById("tkRawScore").textContent = String(rawScore);
    document.getElementById("tkMultVal").textContent = mult.toFixed(1) + "×";
    document.getElementById("tkSignals").textContent = matched.length ? matched.join(", ") : "None";
    document.getElementById("tkGateStatus").textContent = gateStatus;
    document.getElementById("tkDecisionText").textContent = decisionText;

    const payloadBox = document.getElementById("tkPayloadBox");
    if (payloadBox) {
      if (blocked || weighted < 3) {
        payloadBox.textContent =
          "// No network request fired (silence-first / privacy gate active).";
      } else {
        const lastSentence = text.split(/(?<=[.!?])\s+/).pop() || text;
        payloadBox.textContent = JSON.stringify(
          {
            text: lastSentence,
            context,
            language,
            is_pro: true,
            trigger: weighted >= 5 ? "auto" : "show"
          },
          null,
          2
        );
      }
    }
  }

  sampleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-tk-sample");
      if (!key || !SAMPLES[key] || !sentenceEl) return;
      sentenceEl.value = SAMPLES[key];
      sampleBtns.forEach((b) => b.classList.toggle("active", b === btn));
      evaluateDcePreview();
    });
  });

  sentenceEl?.addEventListener("input", evaluateDcePreview);
  contextEl?.addEventListener("change", evaluateDcePreview);
  languageEl?.addEventListener("change", evaluateDcePreview);

  evaluateDcePreview();
})();
