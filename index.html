<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Aura-Hear | Smart Assistive Audio Companion</title>
  <link rel="stylesheet" href="dt.css" />
</head>
<body>
  <div class="app-shell">
    <!-- LOGIN SCREEN -->
    <section id="loginScreen" class="login-wrapper">
      <div class="card">
        <div class="brand login-brand">
          <span class="logo-dot"></span>
          <div>
            <h1>Aura-Hear</h1>
            <p class="subtitle">Personalized Assistive Audio Companion</p>
          </div>
        </div>

        <p class="muted">
          Enter your details to personalize your EQ profile, relative emergency contact, and Aura-Bot assistant.
        </p>

        <form id="loginForm" class="login-form">
          <div class="field-group">
            <label for="userNameInput">Your Full Name</label>
            <input type="text" id="userNameInput" placeholder="e.g., Rajesh Sharma" required />
          </div>

          <div class="field-row">
            <div class="field-group">
              <label for="relativeNameInput">Relative Name</label>
              <input type="text" id="relativeNameInput" placeholder="e.g., Aaradhya" required />
            </div>

            <div class="field-group">
              <label for="relativePhoneInput">Relative Emergency No.</label>
              <input type="tel" id="relativePhoneInput" placeholder="e.g., +91 98765-43210" required />
            </div>
          </div>

          <button type="submit" class="btn primary full-width">Continue to Aura-Hear</button>
        </form>

        <div class="persona-quick">
          <span class="small muted">Or quick-login with a project persona:</span>
          <div class="persona-pills">
            <button
              type="button"
              class="pill-btn"
              data-name="Rajesh (85)"
              data-rel-name="Vikram (Son)"
              data-rel-phone="+91 98111-22334"
            >Rajesh, 85</button>
            <button
              type="button"
              class="pill-btn"
              data-name="Kusum (32)"
              data-rel-name="Rohan (Husband)"
              data-rel-phone="+91 98222-33445"
            >Kusum, 32</button>
            <button
              type="button"
              class="pill-btn"
              data-name="Amit (15)"
              data-rel-name="Sunita (Mother)"
              data-rel-phone="+91 98333-44556"
            >Amit, 15</button>
          </div>
        </div>
      </div>
    </section>

    <!-- MAIN APP -->
    <div id="mainApp" class="hidden">
      <header class="app-header">
        <div class="brand">
          <span class="logo-dot"></span>
          <div>
            <h1>Aura-Hear</h1>
            <p class="subtitle">Welcome, <strong class="user-name-display">User</strong></p>
          </div>
        </div>
        <div class="header-actions">
          <div class="device-pill">
            <span>22h</span>
            <span>LE Audio</span>
          </div>
          <button type="button" class="logout-btn" id="logoutBtn">Logout</button>
        </div>
      </header>

      <nav class="tab-bar" role="tablist">
        <button type="button" class="tab-btn active" data-tab="tuning">1. Tuning</button>
        <button type="button" class="tab-btn" data-tab="control">2. Sound &amp; EQ</button>
        <button type="button" class="tab-btn" data-tab="safety">3. Fall &amp; Care</button>
        <button type="button" class="tab-btn" data-tab="bot">4. Aura-Bot</button>
      </nav>

      <!-- TAB 1: TUNING -->
      <section id="tab-tuning" class="tab-panel active">
        <div class="card" id="stepNoiseCheck">
          <div class="step-badge">Step 1 of 3 • Ambient Check</div>
          <h2>Hi <span class="user-name-display">User</span>, Let's Check Room Noise</h2>
          <p class="muted">
            Keep background noise below <strong>40 dB</strong> so <span class="user-name-display">User</span>'s hearing calibration is accurate.
          </p>

          <div class="meter-box">
            <div class="meter-label">
              <span>Room Noise Level</span>
              <strong id="noiseDbValue">34 dB (Quiet — Ready)</strong>
            </div>
            <div class="meter-track">
              <div class="meter-fill" id="noiseBar" style="width: 34%;"></div>
            </div>
          </div>

          <div class="btn-row">
            <button type="button" class="btn secondary" id="simulateNoiseBtn">Simulate Noisy Room</button>
            <button type="button" class="btn primary" id="startTestBtn">Start Hearing Test</button>
          </div>
        </div>

        <div class="card hidden" id="stepToneTest">
          <div class="step-badge" id="testProgressBadge">Step 2 of 3 • Frequency 1 of 5</div>
          <h2 id="toneTitle">Testing: 250 Hz</h2>
          <p class="muted" id="toneDesc">
            Tap <strong>Play Tone</strong> to listen, then choose whether you heard it.
          </p>

          <div class="tone-visualizer">
            <div class="pulse-ring" id="pulseRing"></div>
            <span class="freq-readout" id="freqReadout">250 Hz</span>
          </div>

          <div class="btn-row">
            <button type="button" class="btn secondary" id="playToneBtn">Play Tone</button>
          </div>

          <div class="response-grid">
            <button type="button" class="btn success" id="heardYesBtn">I Hear It Clearly</button>
            <button type="button" class="btn warning" id="heardSoftBtn">Faint / Barely</button>
            <button type="button" class="btn danger" id="heardNoBtn">Did Not Hear</button>
          </div>
        </div>

        <div class="card hidden" id="stepResult">
          <div class="step-badge">Step 3 of 3 • Saved to LE Audio Chip</div>
          <h2><span class="user-name-display">User</span>'s Personalized EQ Curve</h2>
          <p class="muted">
            Your custom frequency curve is saved on <span class="user-name-display">User</span>'s device chip for daily use.
          </p>

          <div class="eq-chart" id="eqChart"></div>

          <div id="medicalAlertBox" class="alert-box hidden">
            <strong>ENT Checkup Recommended for <span class="user-name-display">User</span>:</strong> Multiple frequencies were missed. Please consult an ENT doctor for a medical evaluation.
          </div>

          <div class="btn-row">
            <button type="button" class="btn secondary" id="retakeBtn">Retake Test</button>
            <button type="button" class="btn primary" id="goControlBtn">Open Daily Controls</button>
          </div>
        </div>
      </section>

      <!-- TAB 2: SOUND & EQ -->
      <section id="tab-control" class="tab-panel">
        <div class="card">
          <div class="step-badge">Active Profile: <span class="user-name-display">User</span></div>
          <h2>Environment Sound Presets</h2>
          <p class="muted">Switch listening modes and fine-tune speech clarity for <span class="user-name-display">User</span>.</p>

          <div class="mode-grid">
            <button type="button" class="mode-card active" data-mode="home">
              <strong>Quiet Home</strong>
              <small>Natural awareness</small>
            </button>
            <button type="button" class="mode-card" data-mode="cafe">
              <strong>Noisy Cafe</strong>
              <small>Crowd noise filter</small>
            </button>
            <button type="button" class="mode-card" data-mode="classroom">
              <strong>Classroom</strong>
              <small>Forward voice focus</small>
            </button>
          </div>

          <div class="slider-group">
            <label for="speechBoost">
              <span>Speech Clarity Boost (2 kHz – 8 kHz)</span>
              <strong id="speechBoostVal">+6 dB</strong>
            </label>
            <input type="range" id="speechBoost" min="0" max="15" value="6" />
          </div>

          <div class="slider-group">
            <label for="noiseReduce">
              <span>AI Background Noise Suppression</span>
              <strong id="noiseReduceVal">65%</strong>
            </label>
            <input type="range" id="noiseReduce" min="0" max="100" value="65" />
          </div>
        </div>
      </section>

      <!-- TAB 3: FALL, TRACKING & CARE -->
      <section id="tab-safety" class="tab-panel">
        <div class="card">
          <div class="step-badge">Lost Device Finder • BLE Signal</div>
          <h2>Find <span class="user-name-display">User</span>'s Lost Earbuds</h2>
          <p class="muted">
            Locate a misplaced bud using last-seen location, proximity signal strength, or a locating sound.
          </p>

          <div class="bud-selector">
            <button type="button" class="bud-pill active" data-bud="left">Left Bud (In Range)</button>
            <button type="button" class="bud-pill" data-bud="right">Right Bud (Misplaced)</button>
          </div>

          <div class="tracker-box">
            <div class="tracker-row">
              <span>Selected Device</span>
              <strong id="trackerBudName">Left Earbud</strong>
            </div>
            <div class="tracker-row">
              <span>Last Seen Location</span>
              <strong id="trackerLocation">Living Room Sofa • 2 mins ago</strong>
            </div>
            <div class="tracker-row">
              <span>Signal Proximity</span>
              <strong id="trackerProximity">Warm (~4m away)</strong>
            </div>
            <div class="meter-track">
              <div class="meter-fill" id="proximityBar" style="width: 68%;"></div>
            </div>
          </div>

          <div class="btn-row">
            <button type="button" class="btn secondary" id="scanSignalBtn">Check Closer Signal</button>
            <button type="button" class="btn primary" id="ringBudBtn">Play Locating Chirp</button>
          </div>
          <p class="share-status" id="trackerStatus"></p>
        </div>

        <div class="card">
          <div class="step-badge">3-Axis Micro-Accelerometer</div>
          <h2>Fall Detection for <span class="user-name-display">User</span></h2>
          <p class="muted">
            Detects sudden head-level drops and alerts <span class="user-name-display">User</span>'s relative if there is no response.
          </p>

          <div class="toggle-row">
            <div>
              <strong>Automatic Emergency SOS</strong>
              <p class="small muted">Notify relative if no response within 15 seconds</p>
            </div>
            <label class="switch">
              <input type="checkbox" id="fallToggle" checked />
              <span class="slider-round"></span>
            </label>
          </div>

          <div class="contact-grid">
            <div class="contact-card">
              <span>Emergency Relative</span>
              <strong id="relativeNameDisplay">Aaradhya</strong>
            </div>
            <div class="contact-card">
              <span>Relative Emergency No.</span>
              <strong id="relativePhoneDisplay">+91 98765-43210</strong>
            </div>
          </div>

          <button type="button" class="btn danger full-width" id="simulateFallBtn">
            Simulate Fall Detection Alert
          </button>

          <div id="fallAlertBanner" class="fall-banner hidden">
            <h3>Sudden Fall Detected for <span class="user-name-display">User</span></h3>
            <p id="fallCountdownText"></p>
            <button type="button" class="btn secondary" id="cancelFallBtn">I'm Okay — Cancel Alert</button>
          </div>
        </div>

        <div class="card">
          <div class="step-badge">Unbundled OTC Tele-Care</div>
          <h2>Remote Audiologist Fine-Tuning</h2>
          <p class="muted">Share <span class="user-name-display">User</span>'s saved EQ profile remotely without clinic hardware markups.</p>
          <button type="button" class="btn primary full-width" id="shareProfileBtn">Export <span class="user-name-display">User</span>'s EQ Profile</button>
          <p class="share-status" id="shareStatus"></p>
        </div>
      </section>

      <!-- TAB 4: AURA-BOT -->
      <section id="tab-bot" class="tab-panel">
        <div class="card">
          <div class="step-badge">Aura-Bot Assistant</div>
          <h2>Ask Aura-Bot</h2>

          <div class="chat-messages" id="chatMessages"></div>

          <div class="quick-prompts">
            <button type="button" class="chip-btn" data-q="Where is my lost earbud?">Find lost bud</button>
            <button type="button" class="chip-btn" data-q="How is my EQ set right now?">My EQ status</button>
            <button type="button" class="chip-btn" data-q="Who is my emergency relative contact?">Emergency no.</button>
            <button type="button" class="chip-btn" data-q="How long does the battery last?">Battery life</button>
          </div>

          <form id="chatForm" class="chat-input-row">
            <input type="text" id="chatInput" placeholder="Ask about lost buds, EQ, emergency no., or battery..." required />
            <button type="submit" class="btn primary">Send</button>
          </form>
        </div>
      </section>
    </div>
  </div>

  <script src="dt.js"></script>
</body>
</html>
