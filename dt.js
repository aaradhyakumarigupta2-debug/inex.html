(function () {
  const FREQUENCIES = [
    { hz: 250, label: "250 Hz", desc: "Low vocal warmth and vowel tones" },
    { hz: 500, label: "500 Hz", desc: "Everyday conversational base" },
    { hz: 1000, label: "1,000 Hz", desc: "Core mid-range speech clarity" },
    { hz: 4000, label: "4,000 Hz", desc: "High consonants (S, F, T)" },
    { hz: 8000, label: "8,000 Hz", desc: "Crisp upper speech articulation" }
  ];

  const MODE_PRESETS = {
    home: { label: "Quiet Home", speech: 6, noise: 40 },
    cafe: { label: "Noisy Cafe", speech: 11, noise: 85 },
    classroom: { label: "Classroom", speech: 13, noise: 75 }
  };

  const BUDS_DATA = {
    left: {
      name: "Left Earbud",
      location: "Living Room Sofa • 2 mins ago",
      proximity: "Warm (~4m away)",
      strength: 68
    },
    right: {
      name: "Right Earbud",
      location: "Study Desk Cushion • 14 mins ago",
      proximity: "Cold (~11m / Out of close range)",
      strength: 28
    }
  };

  let currentUser = {
    name: "Rajesh",
    relativeName: "Aaradhya",
    relativePhone: "+91 98765-43210"
  };

  let currentStep = 0;
  let eqGains = [4, 4, 6, 10, 12];
  let activeMode = "Quiet Home";
  let selectedBud = "left";
  let isNoisyRoom = false;
  let audioCtx = null;
  let fallTimer = null;

  // --- Personalization & Login ---
  function applyPersonalization() {
    document.querySelectorAll(".user-name-display").forEach((el) => {
      el.textContent = currentUser.name;
    });
    document.getElementById("relativeNameDisplay").textContent = currentUser.relativeName;
    document.getElementById("relativePhoneDisplay").textContent = currentUser.relativePhone;
    initBotGreeting();
  }

  function showMainApp() {
    document.getElementById("loginScreen").classList.add("hidden");
    document.getElementById("mainApp").classList.remove("hidden");
    applyPersonalization();
  }

  function loginUser(name, relativeName, relativePhone) {
    currentUser = {
      name: String(name || "").trim() || "User",
      relativeName: String(relativeName || "").trim() || "Emergency Contact",
      relativePhone: String(relativePhone || "").trim() || "+91 98765-43210"
    };
    try {
      localStorage.setItem("auraHearUser", JSON.stringify(currentUser));
    } catch (err) {
      // Ignore storage errors
    }
    showMainApp();
  }

  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    loginUser(
      document.getElementById("userNameInput").value,
      document.getElementById("relativeNameInput").value,
      document.getElementById("relativePhoneInput").value
    );
  });

  document.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      loginUser(btn.dataset.name, btn.dataset.relName, btn.dataset.relPhone);
    });
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    try {
      localStorage.removeItem("auraHearUser");
    } catch (err) {
      // Ignore storage errors
    }
    clearInterval(fallTimer);
    document.getElementById("fallAlertBanner").classList.add("hidden");
    document.getElementById("mainApp").classList.add("hidden");
    document.getElementById("loginScreen").classList.remove("hidden");
  });

  try {
    const saved = localStorage.getItem("auraHearUser");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.name && parsed.relativeName && parsed.relativePhone) {
        currentUser = parsed;
        showMainApp();
      }
    }
  } catch (err) {
    // Stay on login screen if saved data is unreadable
  }

  // --- Tab Navigation ---
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  function switchTab(tabName) {
    tabBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.tab === tabName));
    tabPanels.forEach((panel) => panel.classList.toggle("active", panel.id === "tab-" + tabName));
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // --- Shared Tone / Chirp Generator ---
  function playToneFrequency(frequency, durationSec) {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!audioCtx && AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx) {
        if (audioCtx.state === "suspended") {
          audioCtx.resume();
        }
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);

        gainNode.gain.setValueAtTime(0.001, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.15, audioCtx.currentTime + 0.06);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + durationSec);

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + durationSec + 0.04);
      }
    } catch (err) {
      // Fallback gracefully if audio is restricted
    }
  }

  // --- Step 1: Noise Check ---
  const noiseDbValue = document.getElementById("noiseDbValue");
  const noiseBar = document.getElementById("noiseBar");
  const simulateNoiseBtn = document.getElementById("simulateNoiseBtn");
  const startTestBtn = document.getElementById("startTestBtn");

  simulateNoiseBtn.addEventListener("click", () => {
    isNoisyRoom = !isNoisyRoom;
    if (isNoisyRoom) {
      noiseDbValue.textContent = "58 dB (Too Loud — Move to Quiet Room)";
      noiseBar.style.width = "76%";
      noiseBar.style.background = "#e15b44";
      startTestBtn.disabled = true;
      startTestBtn.style.opacity = "0.5";
      simulateNoiseBtn.textContent = "Reset Quiet Room";
    } else {
      noiseDbValue.textContent = "34 dB (Quiet — Ready)";
      noiseBar.style.width = "34%";
      noiseBar.style.background = "#0f766e";
      startTestBtn.disabled = false;
      startTestBtn.style.opacity = "1";
      simulateNoiseBtn.textContent = "Simulate Noisy Room";
    }
  });

  // --- Step 2: Tone Audiogram ---
  function playTestTone(frequency) {
    playToneFrequency(frequency, 0.9);
    const ring = document.getElementById("pulseRing");
    ring.classList.remove("playing");
    void ring.offsetWidth;
    ring.classList.add("playing");
    setTimeout(() => ring.classList.remove("playing"), 950);
  }

  function loadFrequencyStep() {
    const item = FREQUENCIES[currentStep];
    document.getElementById("testProgressBadge").textContent =
      "Step 2 of 3 • Frequency " + (currentStep + 1) + " of " + FREQUENCIES.length;
    document.getElementById("toneTitle").textContent = "Testing " + currentUser.name + ": " + item.label;
    document.getElementById("toneDesc").textContent =
      item.desc + ". Tap Play Tone, then select what you heard.";
    document.getElementById("freqReadout").textContent = item.label;
  }

  startTestBtn.addEventListener("click", () => {
    currentStep = 0;
    eqGains = [];
    document.getElementById("stepNoiseCheck").classList.add("hidden");
    document.getElementById("stepToneTest").classList.remove("hidden");
    loadFrequencyStep();
    playTestTone(FREQUENCIES[0].hz);
  });

  document.getElementById("playToneBtn").addEventListener("click", () => {
    playTestTone(FREQUENCIES[currentStep].hz);
  });

  function recordResponse(gainBoost) {
    eqGains.push(gainBoost);
    currentStep += 1;
    if (currentStep < FREQUENCIES.length) {
      loadFrequencyStep();
      playTestTone(FREQUENCIES[currentStep].hz);
    } else {
      showEqResults();
    }
  }

  document.getElementById("heardYesBtn").addEventListener("click", () => recordResponse(4));
  document.getElementById("heardSoftBtn").addEventListener("click", () => recordResponse(12));
  document.getElementById("heardNoBtn").addEventListener("click", () => recordResponse(20));

  // --- Step 3: EQ Curve ---
  function showEqResults() {
    document.getElementById("stepToneTest").classList.add("hidden");
    document.getElementById("stepResult").classList.remove("hidden");

    const chart = document.getElementById("eqChart");
    chart.innerHTML = "";

    eqGains.forEach((db, idx) => {
      const col = document.createElement("div");
      col.className = "eq-col";

      const dbTag = document.createElement("span");
      dbTag.className = "eq-db";
      dbTag.textContent = "+" + db + "dB";

      const bar = document.createElement("div");
      bar.className = "eq-bar";
      bar.style.height = db * 4.5 + "px";

      const hzTag = document.createElement("span");
      hzTag.className = "eq-hz";
      hzTag.textContent = FREQUENCIES[idx].label.replace(" Hz", "");

      col.appendChild(dbTag);
      col.appendChild(bar);
      col.appendChild(hzTag);
      chart.appendChild(col);
    });

    const missedCount = eqGains.filter((db) => db >= 20).length;
    document.getElementById("medicalAlertBox").classList.toggle("hidden", missedCount < 2);
  }

  document.getElementById("retakeBtn").addEventListener("click", () => {
    document.getElementById("stepResult").classList.add("hidden");
    document.getElementById("stepNoiseCheck").classList.remove("hidden");
  });

  document.getElementById("goControlBtn").addEventListener("click", () => switchTab("control"));

  // --- Tab 2: Presets & Sliders ---
  const speechSlider = document.getElementById("speechBoost");
  const noiseSlider = document.getElementById("noiseReduce");

  document.querySelectorAll(".mode-card").forEach((card) => {
    card.addEventListener("click", () => {
      document.querySelectorAll(".mode-card").forEach((c) => c.classList.remove("active"));
      card.classList.add("active");

      const preset = MODE_PRESETS[card.dataset.mode] || MODE_PRESETS.home;
      activeMode = preset.label;
      speechSlider.value = preset.speech;
      noiseSlider.value = preset.noise;
      document.getElementById("speechBoostVal").textContent = "+" + preset.speech + " dB";
      document.getElementById("noiseReduceVal").textContent = preset.noise + "%";
    });
  });

  speechSlider.addEventListener("input", (e) => {
    document.getElementById("speechBoostVal").textContent = "+" + e.target.value + " dB";
  });

  noiseSlider.addEventListener("input", (e) => {
    document.getElementById("noiseReduceVal").textContent = e.target.value + "%";
  });

  // --- Tab 3: Lost Device Tracking ---
  const trackerBudName = document.getElementById("trackerBudName");
  const trackerLocation = document.getElementById("trackerLocation");
  const trackerProximity = document.getElementById("trackerProximity");
  const proximityBar = document.getElementById("proximityBar");
  const trackerStatus = document.getElementById("trackerStatus");

  function renderBudTracker() {
    const bud = BUDS_DATA[selectedBud];
    trackerBudName.textContent = bud.name;
    trackerLocation.textContent = bud.location;
    trackerProximity.textContent = bud.proximity;
    proximityBar.style.width = bud.strength + "%";
    proximityBar.style.background = bud.strength >= 75 ? "#15803d" : bud.strength >= 50 ? "#0f766e" : "#d97706";
  }

  document.querySelectorAll(".bud-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".bud-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      selectedBud = pill.dataset.bud;
      trackerStatus.textContent = "";
      renderBudTracker();
    });
  });

  document.getElementById("scanSignalBtn").addEventListener("click", () => {
    const bud = BUDS_DATA[selectedBud];
    if (bud.strength < 90) {
      bud.strength = Math.min(95, bud.strength + 25);
      bud.proximity = bud.strength >= 85 ? "Hot (Very Close — <1.5m)" : "Warm (~2.5m away)";
    } else {
      bud.strength = 45;
      bud.proximity = "Warm (~5m away)";
    }
    renderBudTracker();
    trackerStatus.textContent =
      "Updated BLE RSSI proximity for " + currentUser.name + "'s " + bud.name + ": " + bud.proximity + ".";
  });

  document.getElementById("ringBudBtn").addEventListener("click", () => {
    playToneFrequency(1400, 0.25);
    setTimeout(() => playToneFrequency(1850, 0.25), 300);
    const bud = BUDS_DATA[selectedBud];
    trackerStatus.textContent =
      "Playing locating chirp on " + currentUser.name + "'s " + bud.name + " (if powered on and within LE Audio range).";
  });

  // --- Tab 3: Fall Detection & Export ---
  const fallBanner = document.getElementById("fallAlertBanner");
  const fallCountdownText = document.getElementById("fallCountdownText");

  document.getElementById("simulateFallBtn").addEventListener("click", () => {
    if (!document.getElementById("fallToggle").checked) {
      alert("Turn ON Automatic Emergency SOS for " + currentUser.name + " first.");
      return;
    }
    clearInterval(fallTimer);
    let seconds = 15;
    fallBanner.classList.remove("hidden");
    fallCountdownText.innerHTML =
      'Voice check: "' +
      currentUser.name +
      ', are you okay?" Alerting <strong>' +
      currentUser.relativeName +
      " (" +
      currentUser.relativePhone +
      ")</strong> in <strong>" +
      seconds +
      "s</strong>...";

    fallTimer = setInterval(() => {
      seconds -= 1;
      if (seconds > 0) {
        fallCountdownText.innerHTML =
          'Voice check: "' +
          currentUser.name +
          ', are you okay?" Alerting <strong>' +
          currentUser.relativeName +
          " (" +
          currentUser.relativePhone +
          ")</strong> in <strong>" +
          seconds +
          "s</strong>...";
      } else {
        clearInterval(fallTimer);
        fallCountdownText.innerHTML =
          "<strong>SOS Alert Sent</strong> with " +
          currentUser.name +
          "'s location to <strong>" +
          currentUser.relativeName +
          "</strong> at <strong>" +
          currentUser.relativePhone +
          "</strong>.";
      }
    }, 1000);
  });

  document.getElementById("cancelFallBtn").addEventListener("click", () => {
    clearInterval(fallTimer);
    fallBanner.classList.add("hidden");
  });

  document.getElementById("shareProfileBtn").addEventListener("click", () => {
    const summary = eqGains.map((db, i) => FREQUENCIES[i].label + ": +" + db + "dB").join(" | ");
    document.getElementById("shareStatus").textContent =
      "Exported " + currentUser.name + "'s EQ Profile (" + summary + ") for remote review.";
  });

  // --- Tab 4: Aura-Bot ---
  const chatMessages = document.getElementById("chatMessages");

  function addChatBubble(text, sender) {
    const div = document.createElement("div");
    div.className = "msg " + sender;
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function initBotGreeting() {
    chatMessages.innerHTML = "";
    addChatBubble(
      "Hello " +
        currentUser.name +
        "! I am Aura-Bot. Emergency relative: " +
        currentUser.relativeName +
        " (" +
        currentUser.relativePhone +
        "). Ask me about lost buds, EQ, battery, or clinic cost savings.",
      "bot"
    );
  }

  function generateBotReply(query) {
    const q = query.toLowerCase();
    const eqSummary = eqGains.map((db, i) => FREQUENCIES[i].label + " (+" + db + "dB)").join(", ");
    const bud = BUDS_DATA[selectedBud];

    if (q.includes("lost") || q.includes("find") || q.includes("track") || q.includes("where") || q.includes("bud")) {
      return (
        currentUser.name +
        ", " +
        bud.name +
        " was last seen at " +
        bud.location +
        " (" +
        bud.proximity +
        "). Open Tab 3 (Fall & Care) to check signal strength or play a locating chirp."
      );
    }
    if (q.includes("eq") || q.includes("setting") || q.includes("profile")) {
      return currentUser.name + ", active mode is " + activeMode + " with EQ curve: " + eqSummary + ".";
    }
    if (q.includes("fall") || q.includes("sos") || q.includes("relative") || q.includes("no") || q.includes("number") || q.includes("contact")) {
      return (
        "If " +
        currentUser.name +
        " has a sudden fall and does not cancel within 15 seconds, an alert goes to " +
        currentUser.relativeName +
        " at " +
        currentUser.relativePhone +
        "."
      );
    }
    if (q.includes("clinic") || q.includes("cost") || q.includes("cheap") || q.includes("doctor") || q.includes("ent")) {
      return (
        "Aura-Hear unbundles hardware from high clinic markups and custom mold fees using self-tuning and swappable tips, while keeping ENT checkups available for medical ear concerns."
      );
    }
    if (q.includes("battery") || q.includes("charge") || q.includes("hour")) {
      return (
        "With low-power Bluetooth LE Audio, " +
        currentUser.name +
        "'s device targets up to 22 hours of runtime plus extra charges in the pocket case."
      );
    }
    return (
      "I can help " +
      currentUser.name +
      " locate a lost bud, check EQ settings, view emergency relative contact (" +
      currentUser.relativePhone +
      "), or check battery life."
    );
  }

  document.getElementById("chatForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("chatInput");
    const text = input.value.trim();
    if (!text) return;

    addChatBubble(text, "user");
    input.value = "";
    setTimeout(() => addChatBubble(generateBotReply(text), "bot"), 200);
  });

  document.querySelectorAll(".chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const q = btn.dataset.q;
      addChatBubble(q, "user");
      setTimeout(() => addChatBubble(generateBotReply(q), "bot"), 200);
    });
  });

  renderBudTracker();
})();
