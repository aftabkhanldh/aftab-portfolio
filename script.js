/* ==========================================================================
   AFTAB KHAN (AK) — V2.0 "2050 DARK ARCHITECT" (PART 1)
   Vanilla JS only • Zero frameworks • Zero fake metrics
   Saare tunable values neeche ek hi CONFIG object mein hain.
   ========================================================================== */

const CONFIG = {
  // === GATE / SEAL ("Pre-boot ritual") ===
  seal: {
    turnsToUnlock: 1.5,         // Unlock ke liye kitne poore gol chakkar chahiye (1.5 = 540 deg)
    dragSensitivity: 0.84,      // Halka wazan/resistance (chhota = bhari feel)
    minMoveRad: 0.008,          // Chhote jitter ignore karne ke liye
    deadzonePx: 14,             // Seal ke bilkul center ke paas jump rokne ke liye
    snapBackPctPerSec: 16,      // Jaldi chhodne par kitni speed se wapas 0% aaye
    idleSpinDegPerSec: 4.5,     // Idle halat mein seal kitni dheeme ghoome
    vibrateEnabled: true,       // Mobile support ho to halke haptics
    vibrateStepPct: 8,          // Har kitne % pe halka vibrate tick ho
    vibrateDurationMs: 12,      // Vibration kitni der ka ho
    keyFillPctPerSec: 52,       // Space / Enter hold karne pe bharne ki speed
    fpHoldDurationMs: 3500,     // Fingerprint pad hold time (~3.5s)
    unlockDurationMs: 1150,     // 100% hone ke baad gate khulne ka animation time
    reducedUnlockMs: 280,       // Reduced-motion mode mein fast fade
    rememberInSession: true,    // Tab reload pe dobara gate na aaye (sessionStorage)
    storageKey: "ak_v2_gate_unlocked"
  },

  // === BATS (SVG silhouettes + perched-then-startled) ===
  bats: {
    normalCount: 3,             // Normal devices pe ek saath active bat pool
    lowCount: 1,                // Low-end / low FPS mode mein sirf 1 bat
    minIntervalMs: 3600,        // Agle bat ke aane ka min gap
    maxIntervalMs: 9200,        // Agle bat ke aane ka max gap
    minDurationMs: 4400,        // Screen cross karne ka min time (fast bat)
    maxDurationMs: 8800,        // Screen cross karne ka max time (slow distant bat)
    minSizePx: 28,              // Sabse chhota door wala bat
    maxSizePx: 68,              // Sabse bada paas wala bat
    frontChance: 0.22,          // Kitne % bats Aftab ke aage se guzrein
    perchChance: 0.34,          // Kitne % chance pe bat pillar pe baith kar ude
    perchMinWaitMs: 2800,       // Baithne ke baad udne se pehle min wait
    perchMaxWaitMs: 6000        // Baithne ke baad udne se pehle max wait
  },

  // === LIGHT BEAM DUST (small canvas strictly beam ke andar, DPR=1) ===
  dust: {
    normalParticles: 14,        // Normal devices pe dust particles
    lowParticles: 6,            // Low-end / low FPS mode mein dust particles
    minSizePx: 0.9,             // Chhota dust speck
    maxSizePx: 2.1,             // Bada dust speck
    minSpeedY: 0.08,            // Dheeme upar/neeche behna
    maxSpeedY: 0.22,
    maxDriftX: 0.12,            // Halka side drift
    maxDpr: 1,                  // Strict DPR cap 1 for smooth mobile GPU
    redrawIntervalMs: 42        // ~24fps dust redraw (looks identical, huge GPU savings)
  },

  // === FOG & ATMOSPHERE (CSS vars yahan se sync hoti hain) ===
  fog: {
    farSpeedSec: 46,            // Door wali dhund ka drift time
    nearSpeedSec: 28,           // Paas wali dhund ka drift time
    shaftBreathSec: 9,          // Light beam ka breathe cycle
    floorShimmerSec: 7          // Gheeley farsh ka halka shimmer
  },

  // === 3-LAYER PARALLAX (bg, text, person) ===
  parallax: {
    bgStrength: 8,              // Sabse peeche wala corridor (kam hile)
    textStrength: 18,           // Beechwale letters
    personStrength: 28,         // Sabse aage Aftab cutout (zyada depth)
    smoothing: 0.08,            // Motion ki narmi (0.04 = slow, 0.15 = snappy)
    enableGyro: true,           // Mobile tilt parallax (safe optional fallback)
    gyroMaxDeg: 18              // Maximum tilt angle mapping
  },

  // === METALLIC SHIMMER ===
  shimmer: {
    nameIntervalMs: 6800,       // "AFTAB KHAN" pe glint wave kitni der baad aaye
    letterStaggerMs: 65,        // Ek letter se agle letter ka gap
    logoIntervalMs: 9000        // Top-left bat logo bronze sheen cycle
  },

  // === AUTO QUALITY SCALING ===
  quality: {
    lowMemoryGb: 2,             // Low memory device pe auto low mode
    lowCores: 4,                // Kam CPU cores pe low mode check
    lowFpsThreshold: 45,        // Isse neeche FPS jaye to quality drop
    fpsWindowMs: 1000,          // Kitni der ka FPS average measure ho
    dropsBeforeLow: 3           // Kitni baar low FPS aane pe downgrade ho
  },

  // === PART 2: SECTION REVEALS & PARALLAX ===
  part2: {
    revealDelayMs: 130,         // Staggered line reveal gap (ms)
    originParallax: 18,         // Section 02 cutout parallax depth (px)
    archiveParallax: 20,        // Section 04 masked figure parallax depth (px)
    sphereParallax: 16          // Section 05 ORBIT sphere parallax depth (px)
  },

  // === PART 2: SECTION 03 ECOSYSTEM CAROUSEL ===
  ecosystem: {
    dragPxPerDoor: 190,         // Kitne px drag pe agla door focus ho
    rotateSpeedMs: 650,         // Snap transition speed (ms)
    doors: [
      {
        id: "archive",
        num: "01",
        title: "THE AFTAB ARCHIVE",
        urlLabel: "the-aftab-archive.vercel.app",
        href: "https://the-aftab-archive.vercel.app",
        img: "assets/door-arch.webp",
        w: 800,
        h: 1196,
        isFrame: false
      },
      {
        id: "orbit",
        num: "02",
        title: "ORBIT-AI",
        urlLabel: "github.com/aftabkhanldh/orbit-ai-releases",
        href: "https://github.com/aftabkhanldh/orbit-ai-releases",
        img: "assets/door-orbit.webp",
        w: 700,
        h: 1024,
        isFrame: false
      },
      {
        id: "blog",
        num: "03",
        title: "AFTAB ART BLOG",
        urlLabel: "aftab.art.blog",
        href: "https://aftab.art.blog",
        img: "assets/door-frame.webp",
        w: 700,
        h: 1024,
        isFrame: true
      }
    ]
  },

  // === PART 2: SECTION 05 SPHERE ===
  sphere: {
    spinSec: 72,                // Sphere ka bahut slow rotation time (sec)
    floatSec: 7.5               // Slow up-down float cycle (sec)
  },

  // === SOUND & VIBRATION (Web Audio synth, zero files) ===
  sound: {
    enabled: true,              // Default unmuted (starts only after first touch/key)
    storageKey: "ak_v2_sound_muted",
    masterVolume: 0.26,         // Overall sound volume (0..1)
    tickMinMs: 75,              // 100% ke paas fast clockwork tick
    tickMaxMs: 280,             // 0% pe slow clockwork tick
    humBaseHz: 58,              // Rising hum start pitch
    humMaxHz: 196,              // Rising hum end pitch
    whooshCooldownMs: 650       // Section whoosh spam rokne ke liye
  },

  // === TRANSMISSION TRANSITION (section change wipe + heading decode) ===
  transmission: {
    durationMs: 600,            // Wipe overlay duration (ms)
    cooldownMs: 750,            // Jaldi scroll pe spam rokne ke liye
    decodeDurationMs: 460,      // Heading scramble-to-real decode time
    charset: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/•—"
  },

  // === DECK NAVIGATION (one section per screen) ===
  deck: {
    lockMs: 780,                // Transition ke dauran input lock (ms)
    swapDelayMs: 185,           // Shutters peak pe section swap time (ms)
    swipeThresholdPx: 44,       // Deliberate vertical swipe min distance
    wheelThreshold: 18          // Trackpad noise ignore threshold
  },

  // === HERO 3D TILT & RISING EMBERS (small canvas, DPR=1) ===
  embers: {
    normalCount: 22,            // Normal devices pe rising embers
    lowCount: 9,                // Low-end / low FPS mode mein embers
    maxDpr: 1,                  // Strict DPR=1 mobile GPU cap
    redrawIntervalMs: 33,       // ~30fps ember draw throttle
    tiltMaxDegX: 5.5,           // Vertical 3D tilt (deg)
    tiltMaxDegY: 6.5            // Horizontal 3D tilt (deg)
  },

  // === HONEST TELEMETRY ===
  telemetry: {
    clockIntervalMs: 1000       // Local clock update interval
  }
};

(() => {
  "use strict";

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const prefersReduced = () => reducedMotionQuery.matches;

  // Apply CONFIG timings to CSS custom properties (single source of truth)
  const root = document.documentElement;
  root.style.setProperty("--fog-far-sec", `${CONFIG.fog.farSpeedSec}s`);
  root.style.setProperty("--fog-near-sec", `${CONFIG.fog.nearSpeedSec}s`);
  root.style.setProperty("--shaft-breath-sec", `${CONFIG.fog.shaftBreathSec}s`);
  root.style.setProperty("--floor-shimmer-sec", `${CONFIG.fog.floorShimmerSec}s`);
  root.style.setProperty("--logo-sheen-sec", `${CONFIG.shimmer.logoIntervalMs / 1000}s`);
  root.style.setProperty("--reveal-delay-ms", `${CONFIG.part2.revealDelayMs}ms`);
  root.style.setProperty("--sphere-spin-sec", `${CONFIG.sphere.spinSec}s`);
  root.style.setProperty("--sphere-float-sec", `${CONFIG.sphere.floatSec}s`);
  root.style.setProperty(
    "--unlock-ms",
    `${prefersReduced() ? CONFIG.seal.reducedUnlockMs : CONFIG.seal.unlockDurationMs}ms`
  );

  // DOM references
  const body = document.body;
  const gate = document.getElementById("gate");
  const sealStage = document.getElementById("sealStage");
  const sealControl = document.getElementById("sealControl");
  const sealRotor = document.getElementById("sealRotor");
  const dialRingOuter = document.getElementById("dialRingOuter");
  const dialRingInner = document.getElementById("dialRingInner");
  const dialProgress = document.getElementById("dialProgress");
  const handshakePctEl = document.getElementById("handshakePct");
  const skipLink = document.getElementById("skipLink");
  const fpPad = document.getElementById("fpPad");
  const fpWrap = fpPad ? fpPad.closest(".fp-wrap") : null;
  const hudLogoLink = document.getElementById("hudLogoLink");
  const hudScroll = document.getElementById("hudScroll");
  const telTime = document.getElementById("telTime");
  const batBackLayer = document.getElementById("batBackLayer");
  const batFrontLayer = document.getElementById("batFrontLayer");
  const dustCanvas = document.getElementById("dustCanvas");
  const emberCanvas = document.getElementById("emberCanvas");
  const heroNameEl = document.getElementById("heroName");
  const originBat = document.getElementById("originBat");
  const heroChars = Array.from(document.querySelectorAll("#heroName .ch"));
  const parallaxLayers = {
    bg: document.querySelector('[data-parallax="bg"]'),
    text: document.querySelector('[data-parallax="text"]'),
    person: document.querySelector('[data-parallax="person"]')
  };
  const parallaxItems = {
    origin: document.querySelector('[data-parallax-item="origin"]'),
    archive: document.querySelector('[data-parallax-item="archive"]'),
    sphere: document.querySelector('[data-parallax-item="sphere"]')
  };
  const sectionRatios = new Map();
  let originBatFired = false;
  const activeSections = new Set();

  // Runtime state
  let isTabHidden = document.hidden;
  let isUnlocked = false;
  let isUnlocking = false;
  let isLowQuality = detectInitialLowQuality();
  let mainRafId = null;
  let lastFrameTime = performance.now();

  if (isLowQuality) {
    body.classList.add("quality-low");
  }

  // ===== INITIAL LOW-END DETECTION =====
  function detectInitialLowQuality() {
    const mem = navigator.deviceMemory;
    const cores = navigator.hardwareConcurrency;
    if (typeof mem === "number" && mem <= CONFIG.quality.lowMemoryGb) return true;
    if (typeof cores === "number" && cores <= CONFIG.quality.lowCores && mem !== undefined && mem <= 3) return true;
    return false;
  }

  // ===== SAFE SESSION STORAGE =====
  function readUnlockedSession() {
    if (!CONFIG.seal.rememberInSession) return false;
    try {
      return window.sessionStorage.getItem(CONFIG.seal.storageKey) === "1";
    } catch {
      return false;
    }
  }

  function writeUnlockedSession(val) {
    if (!CONFIG.seal.rememberInSession) return;
    try {
      if (val) {
        window.sessionStorage.setItem(CONFIG.seal.storageKey, "1");
      } else {
        window.sessionStorage.removeItem(CONFIG.seal.storageKey);
      }
    } catch {
      // Storage blocked or private mode — gracefully ignore
    }
  }

  // ===== BUILD OUTER BRONZE SVG TICK RINGS (strictly outside seal edge!) =====
  // seal.webp radius inside 140% viewBox(600) is 214.3 — all ticks live at r >= 224
  function buildBronzeDialRings() {
    const SVG_NS = "http://www.w3.org/2000/svg";
    const cx = 300;
    const cy = 300;

    function addTick(parent, angleDeg, r1, r2, width, opacity) {
      const rad = (angleDeg * Math.PI) / 180;
      const line = document.createElementNS(SVG_NS, "line");
      line.setAttribute("x1", (cx + Math.cos(rad) * r1).toFixed(2));
      line.setAttribute("y1", (cy + Math.sin(rad) * r1).toFixed(2));
      line.setAttribute("x2", (cx + Math.cos(rad) * r2).toFixed(2));
      line.setAttribute("y2", (cy + Math.sin(rad) * r2).toFixed(2));
      line.setAttribute("stroke-width", width);
      line.setAttribute("stroke-opacity", opacity);
      parent.appendChild(line);
    }

    if (dialRingOuter) {
      for (let i = 0; i < 120; i++) {
        const major = i % 10 === 0;
        const mid = i % 5 === 0;
        const len = major ? 16 : mid ? 10 : 6;
        addTick(dialRingOuter, i * 3, 262, 262 + len, major ? "1.6" : "0.9", major ? "0.95" : "0.52");
      }
    }

    if (dialRingInner) {
      for (let i = 0; i < 72; i++) {
        const major = i % 6 === 0;
        const len = major ? 11 : 5;
        addTick(dialRingInner, i * 5, 226, 226 + len, major ? "1.35" : "0.85", major ? "0.82" : "0.42");
      }
    }
  }

  // ===== PROGRESS RING SETUP =====
  const RING_RADIUS = 248;
  const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
  if (dialProgress) {
    dialProgress.style.strokeDasharray = String(RING_CIRCUMFERENCE);
    dialProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
  }

  // ===== SEAL INTERACTION STATE & PHYSICS =====
  const totalRadToUnlock = CONFIG.seal.turnsToUnlock * Math.PI * 2;
  const sealState = {
    progressPct: 0,       // 0..100
    visualDeg: 0,         // Current physical rotation shown on seal
    idleDeg: 0,           // Slow ambient drift
    dragging: false,
    pointerId: null,
    lastAngle: null,
    lastVibeStep: 0,
    keyHeld: false,
    fpHeld: false
  };

  function updateSealUI() {
    const pct = Math.max(0, Math.min(100, sealState.progressPct));
    const rounded = Math.round(pct);
    if (handshakePctEl) handshakePctEl.textContent = `${rounded}%`;
    if (sealControl) {
      sealControl.setAttribute("aria-valuenow", String(rounded));
      sealControl.setAttribute("aria-valuetext", `Handshake ${rounded} percent`);
    }
    if (dialProgress) {
      const offset = RING_CIRCUMFERENCE * (1 - pct / 100);
      dialProgress.style.strokeDashoffset = offset.toFixed(2);
    }
    if (sealRotor) {
      const scale = sealState.dragging ? 1.022 : 1;
      const totalDeg = sealState.idleDeg + sealState.visualDeg;
      sealRotor.style.transform = `rotate(${totalDeg.toFixed(2)}deg) scale(${scale})`;
    }
  }

  // ===== WEB AUDIO SYNTH ENGINE (zero files, starts after first gesture) =====
  const soundToggleBtn = document.getElementById("soundToggle");
  let soundMuted = !CONFIG.sound.enabled;
  try {
    const savedMute = window.localStorage.getItem(CONFIG.sound.storageKey);
    if (savedMute === "1") soundMuted = true;
    else if (savedMute === "0") soundMuted = false;
  } catch {}

  let audioCtx = null;
  let masterGain = null;
  let noiseBuf = null;
  let humOsc = null;
  let humGain = null;
  let lastTickSoundMs = 0;
  let lastWhooshMs = 0;

  function syncMuteUI() {
    if (!soundToggleBtn) return;
    soundToggleBtn.classList.toggle("is-muted", soundMuted);
    soundToggleBtn.setAttribute("aria-pressed", soundMuted ? "true" : "false");
    soundToggleBtn.setAttribute("aria-label", soundMuted ? "Unmute sound" : "Mute sound");
    const lbl = document.getElementById("soundLabel");
    if (lbl) lbl.textContent = soundMuted ? "OFF" : "SFX";
  }

  function ensureAudio() {
    if (soundMuted || isTabHidden) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try {
        audioCtx = new AC();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = CONFIG.sound.masterVolume;
        masterGain.connect(audioCtx.destination);
        // Short reusable noise buffer for clicks, stone rumble, and whoosh
        const sr = audioCtx.sampleRate;
        noiseBuf = audioCtx.createBuffer(1, sr * 1.4, sr);
        const data = noiseBuf.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      } catch {
        return null;
      }
    }
    if (audioCtx.state === "suspended") {
      try { audioCtx.resume(); } catch {}
    }
    return audioCtx;
  }

  function unlockAudioOnGesture() {
    if (!soundMuted) ensureAudio();
  }

  ["pointerdown", "touchstart", "keydown"].forEach((evt) => {
    window.addEventListener(evt, unlockAudioOnGesture, { passive: true });
  });

  if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      soundMuted = !soundMuted;
      try { window.localStorage.setItem(CONFIG.sound.storageKey, soundMuted ? "1" : "0"); } catch {}
      syncMuteUI();
      if (soundMuted) {
        stopHum();
        if (masterGain && audioCtx) {
          masterGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.03);
        }
      } else {
        const ctx = ensureAudio();
        if (ctx && masterGain) {
          masterGain.gain.setTargetAtTime(CONFIG.sound.masterVolume, ctx.currentTime, 0.04);
          playClockTick(35);
        }
      }
    });
  }
  syncMuteUI();

  function playClockTick(pct) {
    const ctx = ensureAudio();
    if (!ctx || !masterGain || soundMuted) return;
    const now = ctx.currentTime;
    const pitchFactor = 1 + (pct / 100) * 0.55;

    // Crisp metallic tick click
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(1150 * pitchFactor, now);
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.028);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.32, now + 0.003);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.036);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  function updateHum(active, pct) {
    if (!active || soundMuted || isTabHidden || pct <= 0.5) {
      stopHum();
      return;
    }
    const ctx = ensureAudio();
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;
    if (!humOsc) {
      humOsc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      humGain = ctx.createGain();
      humOsc.type = "sawtooth";
      filter.type = "lowpass";
      filter.frequency.value = 260;
      humGain.gain.setValueAtTime(0.0001, now);
      humOsc.connect(filter);
      filter.connect(humGain);
      humGain.connect(masterGain);
      humOsc.start(now);
    }
    const t = Math.max(0, Math.min(1, pct / 100));
    const freq = CONFIG.sound.humBaseHz + (CONFIG.sound.humMaxHz - CONFIG.sound.humBaseHz) * t;
    humOsc.frequency.setTargetAtTime(freq, now, 0.06);
    humGain.gain.setTargetAtTime(0.04 + t * 0.14, now, 0.08);
  }

  function stopHum() {
    if (!humGain || !humOsc || !audioCtx) return;
    const now = audioCtx.currentTime;
    try {
      humGain.gain.setTargetAtTime(0.0001, now, 0.05);
      const oldOsc = humOsc;
      window.setTimeout(() => { try { oldOsc.stop(); oldOsc.disconnect(); } catch {} }, 220);
    } catch {}
    humOsc = null;
    humGain = null;
  }

  function playStoneBoom() {
    stopHum();
    const ctx = ensureAudio();
    if (!ctx || !masterGain || soundMuted) return;
    const now = ctx.currentTime;

    // Deep sub-bass stone door thud
    const sub = ctx.createOscillator();
    const subG = ctx.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(98, now);
    sub.frequency.exponentialRampToValueAtTime(26, now + 0.95);
    subG.gain.setValueAtTime(0.001, now);
    subG.gain.linearRampToValueAtTime(0.78, now + 0.02);
    subG.gain.exponentialRampToValueAtTime(0.001, now + 1.15);
    sub.connect(subG);
    subG.connect(masterGain);
    sub.start(now);
    sub.stop(now + 1.2);

    // Lowpass stone rumble noise
    if (noiseBuf) {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(220, now);
      lp.frequency.exponentialRampToValueAtTime(60, now + 1.1);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.001, now);
      ng.gain.linearRampToValueAtTime(0.45, now + 0.04);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 1.25);
      src.connect(lp);
      lp.connect(ng);
      ng.connect(masterGain);
      src.start(now);
      src.stop(now + 1.3);
    }
  }

  function playSectionWhoosh() {
    const nowMs = performance.now();
    if (nowMs - lastWhooshMs < CONFIG.sound.whooshCooldownMs) return;
    lastWhooshMs = nowMs;
    const ctx = ensureAudio();
    if (!ctx || !masterGain || !noiseBuf || soundMuted) return;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 1.6;
    bp.frequency.setValueAtTime(260, now);
    bp.frequency.exponentialRampToValueAtTime(880, now + 0.16);
    bp.frequency.exponentialRampToValueAtTime(220, now + 0.42);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.001, now);
    ng.gain.linearRampToValueAtTime(0.18, now + 0.12);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    src.connect(bp);
    bp.connect(ng);
    ng.connect(masterGain);
    src.start(now);
    src.stop(now + 0.48);
  }

  function triggerHapticTick(pct) {
    if (!CONFIG.seal.vibrateEnabled) return;
    if (typeof navigator.vibrate !== "function") return;
    const step = Math.floor(pct / CONFIG.seal.vibrateStepPct);
    if (step > sealState.lastVibeStep) {
      sealState.lastVibeStep = step;
      try {
        navigator.vibrate(pct > 75 ? [14, 18, 14] : [10]);
      } catch {
        // Silently ignore if blocked by browser policy
      }
    }
  }

  function getPointerAngle(clientX, clientY) {
    const rect = sealControl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = clientX - cx;
    const dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist < CONFIG.seal.deadzonePx) return null;
    return Math.atan2(dy, dx);
  }

  function wrapDeltaAngle(delta) {
    if (delta > Math.PI) return delta - Math.PI * 2;
    if (delta < -Math.PI) return delta + Math.PI * 2;
    return delta;
  }

  function completeUnlock(viaSkip = false) {
    if (isUnlocked || isUnlocking) return;
    isUnlocking = true;
    sealState.dragging = false;
    sealState.keyHeld = false;
    sealState.fpHeld = false;
    if (fpPad) fpPad.classList.remove("is-holding");
    if (fpWrap) fpWrap.classList.remove("is-holding");
    sealState.progressPct = 100;
    updateSealUI();
    writeUnlockedSession(true);

    if (viaSkip) {
      root.style.setProperty("--unlock-ms", `${CONFIG.seal.reducedUnlockMs}ms`);
    } else {
      playStoneBoom();
      if (CONFIG.seal.vibrateEnabled && typeof navigator.vibrate === "function") {
        try { navigator.vibrate([30, 40, 55, 35, 90]); } catch {}
      }
    }

    if (gate) gate.classList.add("is-unlocking");
    setActiveRuler("01");

    const waitMs = (viaSkip || prefersReduced())
      ? CONFIG.seal.reducedUnlockMs
      : CONFIG.seal.unlockDurationMs;

    window.setTimeout(() => {
      revealHeroState(false);
    }, Math.round(waitMs * 0.45));

    window.setTimeout(() => {
      if (gate) {
        gate.classList.remove("is-unlocking");
        gate.classList.add("is-hidden");
        gate.setAttribute("aria-hidden", "true");
      }
      isUnlocking = false;
      updateScrollCue();
      // Reset CSS duration token back to normal for future replay
      root.style.setProperty(
        "--unlock-ms",
        `${prefersReduced() ? CONFIG.seal.reducedUnlockMs : CONFIG.seal.unlockDurationMs}ms`
      );
    }, waitMs);
  }

  function revealHeroState(instant = false) {
    isUnlocked = true;
    body.classList.remove("state-locked");
    body.classList.add("state-unlocked");

    // Apply staggered letter delays right before reveal
    heroChars.forEach((ch, idx) => {
      if (instant || prefersReduced()) {
        ch.style.transitionDelay = "0s";
      } else {
        ch.style.transitionDelay = `${(idx * 55)}ms`;
      }
    });

    if (instant && gate) {
      gate.classList.add("is-hidden");
      gate.setAttribute("aria-hidden", "true");
    }

    goToSection(0, { instant: true, triggerTx: false });
    scheduleShimmerWave(true);
  }

  function replayGate() {
    if (isUnlocking) return;
    isUnlocked = false;
    sealState.progressPct = 0;
    sealState.visualDeg = 0;
    sealState.lastVibeStep = 0;
    sealState.dragging = false;
    sealState.keyHeld = false;
    sealState.fpHeld = false;
    if (fpPad) fpPad.classList.remove("is-holding");
    if (fpWrap) fpWrap.classList.remove("is-holding");
    parallax.targetX = 0;
    parallax.targetY = 0;
    parallax.currX = 0;
    parallax.currY = 0;
    if (sealStage) sealStage.style.transform = "translate3d(0, 0, 0)";
    writeUnlockedSession(false);

    heroChars.forEach((ch) => {
      ch.style.transitionDelay = "0s";
      ch.classList.remove("is-glint");
    });

    body.classList.remove("state-unlocked");
    body.classList.add("state-locked");
    if (gate) {
      gate.classList.remove("is-hidden", "is-unlocking");
      gate.removeAttribute("aria-hidden");
    }
    updateSealUI();
    setActiveRuler("00");
    updateScrollCue();
    if (sealControl) sealControl.focus({ preventScroll: true });
  }

  // Pointer events (touch + mouse unified)
  if (sealControl) {
    sealControl.addEventListener("pointerdown", (e) => {
      if (isUnlocked || isUnlocking) return;
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.preventDefault();
      sealState.dragging = true;
      sealState.pointerId = e.pointerId;
      sealState.lastAngle = getPointerAngle(e.clientX, e.clientY);
      sealControl.classList.add("is-dragging");
      try { sealControl.setPointerCapture(e.pointerId); } catch {}
      updateSealUI();
    });

    sealControl.addEventListener("pointermove", (e) => {
      if (!sealState.dragging || e.pointerId !== sealState.pointerId) return;
      if (isUnlocked || isUnlocking) return;
      const angle = getPointerAngle(e.clientX, e.clientY);
      if (angle === null) return;
      if (sealState.lastAngle === null) {
        sealState.lastAngle = angle;
        return;
      }

      const rawDelta = wrapDeltaAngle(angle - sealState.lastAngle);
      sealState.lastAngle = angle;
      const absDelta = Math.abs(rawDelta);

      if (absDelta < CONFIG.seal.minMoveRad || absDelta > 1.2) return;

      const resisted = rawDelta * CONFIG.seal.dragSensitivity;
      sealState.visualDeg += (resisted * 180) / Math.PI;

      const addedPct = (Math.abs(resisted) / totalRadToUnlock) * 100;
      sealState.progressPct = Math.min(100, sealState.progressPct + addedPct);
      triggerHapticTick(sealState.progressPct);
      updateSealUI();

      if (sealState.progressPct >= 100) {
        completeUnlock(false);
      }
    });

    function releaseDrag(e) {
      if (!sealState.dragging) return;
      if (e && sealState.pointerId !== null && e.pointerId !== sealState.pointerId) return;
      sealState.dragging = false;
      sealState.pointerId = null;
      sealState.lastAngle = null;
      sealControl.classList.remove("is-dragging");
      updateSealUI();
    }

    sealControl.addEventListener("pointerup", releaseDrag);
    sealControl.addEventListener("pointercancel", releaseDrag);

    // Keyboard fallback (hold Space or Enter to fill handshake)
    sealControl.addEventListener("keydown", (e) => {
      if (isUnlocked || isUnlocking) return;
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        sealState.keyHeld = true;
      }
    });

    sealControl.addEventListener("keyup", (e) => {
      if (e.code === "Space" || e.code === "Enter") {
        sealState.keyHeld = false;
      }
    });

    sealControl.addEventListener("blur", () => {
      sealState.keyHeld = false;
    });
  }

  if (skipLink) {
    skipLink.addEventListener("click", (e) => {
      if (!isUnlocked && !isUnlocking) {
        e.preventDefault();
        completeUnlock(true);
      }
    });
  }

  function setFpHolding(holding) {
    if (isUnlocked || isUnlocking) holding = false;
    sealState.fpHeld = holding;
    if (fpPad) fpPad.classList.toggle("is-holding", holding);
    if (fpWrap) fpWrap.classList.toggle("is-holding", holding);
  }

  if (fpPad) {
    fpPad.addEventListener("contextmenu", (e) => e.preventDefault());
    fpPad.addEventListener("pointerdown", (e) => {
      if (isUnlocked || isUnlocking) return;
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.preventDefault();
      try { fpPad.setPointerCapture(e.pointerId); } catch {}
      setFpHolding(true);
    });
    const endFpHold = () => setFpHolding(false);
    fpPad.addEventListener("pointerup", endFpHold);
    fpPad.addEventListener("pointercancel", endFpHold);
    fpPad.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "mouse") endFpHold();
    });
    fpPad.addEventListener("keydown", (e) => {
      if (isUnlocked || isUnlocking) return;
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        setFpHolding(true);
      }
    });
    fpPad.addEventListener("keyup", (e) => {
      if (e.code === "Space" || e.code === "Enter") endFpHold();
    });
    fpPad.addEventListener("blur", endFpHold);
  }

  // ===== RULER + INTERSECTION OBSERVER =====
  const rulerButtons = Array.from(document.querySelectorAll("[data-ruler]"));
  const sections = Array.from(document.querySelectorAll("section[data-section]"));

  // ===== TRANSMISSION TRANSITION & HEADING SCRAMBLE DECODE =====
  const txOverlay = document.getElementById("txOverlay");
  let lastTxMs = 0;
  let txHideTimer = null;

  function decodeHeading(secEl) {
    if (!secEl || prefersReduced()) return;
    const h = secEl.querySelector("h2");
    if (!h) return;
    // Skip elements already decoding
    if (h.dataset.decoding === "1") return;
    if (!h.dataset.origHtml) {
      h.dataset.origHtml = h.innerHTML;
    }
    const origHtml = h.dataset.origHtml;
    const plain = origHtml.replace(/<br\s*\/?>/gi, "\n");
    const chars = CONFIG.transmission.charset;
    const start = performance.now();
    const dur = CONFIG.transmission.decodeDurationMs;
    h.dataset.decoding = "1";

    function step() {
      const p = Math.min(1, (performance.now() - start) / dur);
      if (p >= 1 || isTabHidden) {
        h.innerHTML = origHtml;
        h.dataset.decoding = "0";
        return;
      }
      const revealCount = Math.floor(plain.length * p);
      let out = "";
      for (let i = 0; i < plain.length; i++) {
        const ch = plain[i];
        if (ch === "\n") {
          out += "<br>";
        } else if (ch === " " || i < revealCount) {
          out += ch;
        } else {
          out += chars[(Math.floor(Math.random() * chars.length))];
        }
      }
      h.innerHTML = out;
      window.setTimeout(step, 34);
    }
    step();
  }

  function triggerTransmission(targetCode) {
    if (!txOverlay || isTabHidden) return;
    const now = performance.now();
    if (now - lastTxMs < CONFIG.transmission.cooldownMs) return;
    lastTxMs = now;

    if (txHideTimer) window.clearTimeout(txHideTimer);
    txOverlay.classList.remove("is-active");
    // Flush state cleanly on next frame
    window.requestAnimationFrame(() => {
      txOverlay.classList.add("is-active");
    });

    const targetSec = sections.find((s) => s.getAttribute("data-section") === targetCode);
    if (targetSec && targetCode !== "01") {
      window.setTimeout(() => decodeHeading(targetSec), prefersReduced() ? 0 : 190);
    }

    const dur = prefersReduced() ? 280 : CONFIG.transmission.durationMs;
    txHideTimer = window.setTimeout(() => {
      txOverlay.classList.remove("is-active");
    }, dur + 40);
  }

  let currentSectionCode = "00";

  // ===== ONE-SECTION-PER-SCREEN DECK CONTROLLER =====
  const pageSections = sections.filter((s) => s.getAttribute("data-section") !== "00");
  let activePageIdx = 0;
  let isNavLocked = false;
  let navLockTimer = null;
  let navSwapTimer = null;

  function setActiveRuler(code) {
    currentSectionCode = code;
    rulerButtons.forEach((el) => {
      const match = el.getAttribute("data-ruler") === code;
      el.classList.toggle("is-active", match);
      if (match && (el.tagName === "A" || el.tagName === "BUTTON")) {
        el.setAttribute("aria-current", "true");
      } else {
        el.removeAttribute("aria-current");
      }
    });
    updateScrollCue();
  }

  function applyActivePage(idx) {
    const clamped = Math.max(0, Math.min(pageSections.length - 1, idx));
    activePageIdx = clamped;
    const targetSec = pageSections[clamped];
    const targetCode = targetSec.getAttribute("data-section") || "01";

    activeSections.clear();
    pageSections.forEach((sec, i) => {
      const isTarget = i === clamped;
      sec.classList.toggle("is-active-page", isTarget);
      sec.classList.toggle("is-in-view", isTarget);
      if (isTarget) {
        sec.scrollTop = 0;
        activeSections.add(targetCode);
        // Trigger entrance reveal next frame so CSS transition plays cleanly
        window.requestAnimationFrame(() => {
          sec.classList.add("is-visible");
        });
        if (targetCode === "02" && !originBatFired && originBat && !prefersReduced()) {
          originBatFired = true;
          window.setTimeout(() => originBat.classList.add("is-flying-once"), 520);
        }
        if (targetCode === "03") {
          layoutDoors();
        }
      }
    });

    setActiveRuler(targetCode);
    if (targetCode === "01") {
      resizeDustCanvas();
      resizeEmberCanvas();
    }
  }

  function goToSection(targetIdx, { instant = false, triggerTx = true } = {}) {
    if (!isUnlocked && !instant) return;
    const clamped = Math.max(0, Math.min(pageSections.length - 1, targetIdx));
    if (!instant && clamped === activePageIdx) return;
    if (!instant && isNavLocked) return;

    if (navLockTimer) window.clearTimeout(navLockTimer);
    if (navSwapTimer) window.clearTimeout(navSwapTimer);

    const targetCode = pageSections[clamped].getAttribute("data-section") || "01";

    if (instant || !triggerTx || prefersReduced()) {
      applyActivePage(clamped);
      if (!instant && triggerTx && prefersReduced()) {
        playSectionWhoosh();
        triggerTransmission(targetCode);
      }
      isNavLocked = false;
      return;
    }

    isNavLocked = true;
    playSectionWhoosh();
    triggerTransmission(targetCode);

    navSwapTimer = window.setTimeout(() => {
      applyActivePage(clamped);
    }, CONFIG.deck.swapDelayMs);

    navLockTimer = window.setTimeout(() => {
      isNavLocked = false;
    }, CONFIG.deck.lockMs);
  }

  function getScrollEdge(sec) {
    if (!sec) return { atTop: true, atBottom: true };
    const maxScroll = Math.max(0, sec.scrollHeight - sec.clientHeight);
    return {
      atTop: sec.scrollTop <= 2,
      atBottom: maxScroll <= 2 || sec.scrollTop >= maxScroll - 2
    };
  }

  function canScrollInternally(target, dirY) {
    const sc = target && target.closest ? target.closest("#consoleOutput") : null;
    if (!sc) return false;
    const max = Math.max(0, sc.scrollHeight - sc.clientHeight);
    if (max <= 2) return false;
    if (dirY > 0) return sc.scrollTop < max - 2;
    return sc.scrollTop > 2;
  }

  // Ruler taps jump directly (00 replays gate)
  rulerButtons.forEach((btn) => {
    const code = btn.getAttribute("data-ruler");
    if (code === "00") {
      btn.addEventListener("click", () => {
        if (isUnlocked) replayGate();
      });
      return;
    }
    btn.addEventListener("click", (e) => {
      if (!isUnlocked) {
        e.preventDefault();
        return;
      }
      const idx = pageSections.findIndex((s) => s.getAttribute("data-section") === code);
      if (idx >= 0) {
        e.preventDefault();
        goToSection(idx);
      }
    });
  });

  if (hudLogoLink) {
    hudLogoLink.addEventListener("click", (e) => {
      e.preventDefault();
      if (isUnlocked) goToSection(0);
    });
  }

  // Wheel navigation (one wheel burst at edge = one section)
  window.addEventListener("wheel", (e) => {
    if (!isUnlocked || isUnlocking) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (Math.abs(e.deltaY) < CONFIG.deck.wheelThreshold) return;
    if (canScrollInternally(e.target, e.deltaY)) return;

    const sec = pageSections[activePageIdx];
    const { atTop, atBottom } = getScrollEdge(sec);
    if (e.deltaY > 0 && atBottom) {
      e.preventDefault();
      if (!isNavLocked) goToSection(activePageIdx + 1);
    } else if (e.deltaY < 0 && atTop) {
      e.preventDefault();
      if (!isNavLocked) goToSection(activePageIdx - 1);
    }
  }, { passive: false });

  // Touch swipe navigation (edge-gated, ignores carousel horizontal drag)
  const mainEl = document.getElementById("main");
  if (mainEl) {
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartAtTop = false;
    let touchStartAtBottom = false;
    let touchSkip = false;

    mainEl.addEventListener("touchstart", (e) => {
      if (!isUnlocked || isUnlocking || e.touches.length !== 1) {
        touchSkip = true;
        return;
      }
      const t = e.touches[0];
      const tgt = e.target;
      const inField = tgt && tgt.closest && tgt.closest("input, textarea, select, #consoleOutput");
      touchSkip = Boolean(inField);
      touchStartX = t.clientX;
      touchStartY = t.clientY;
      const edge = getScrollEdge(pageSections[activePageIdx]);
      touchStartAtTop = edge.atTop;
      touchStartAtBottom = edge.atBottom;
    }, { passive: true });

    mainEl.addEventListener("touchend", (e) => {
      if (touchSkip || !isUnlocked || isUnlocking || isNavLocked || e.changedTouches.length !== 1) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      // Ignore horizontal/diagonal drags (e.g. door carousel orbiting!)
      if (Math.abs(dx) > Math.abs(dy) * 0.8) return;
      if (Math.abs(dy) < CONFIG.deck.swipeThresholdPx) return;

      const edge = getScrollEdge(pageSections[activePageIdx]);
      if (dy < 0 && touchStartAtBottom && edge.atBottom) {
        goToSection(activePageIdx + 1);
      } else if (dy > 0 && touchStartAtTop && edge.atTop) {
        goToSection(activePageIdx - 1);
      }
    }, { passive: true });
  }

  // Keyboard navigation (ArrowUp/Down, PageUp/Down, Home/End)
  window.addEventListener("keydown", (e) => {
    if (!isUnlocked || isUnlocking) return;
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable)) return;

    const { atTop, atBottom } = getScrollEdge(pageSections[activePageIdx]);
    if (e.key === "PageDown") {
      e.preventDefault();
      goToSection(activePageIdx + 1);
    } else if (e.key === "PageUp") {
      e.preventDefault();
      goToSection(activePageIdx - 1);
    } else if (e.key === "ArrowDown" && atBottom) {
      e.preventDefault();
      goToSection(activePageIdx + 1);
    } else if (e.key === "ArrowUp" && atTop) {
      e.preventDefault();
      goToSection(activePageIdx - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      goToSection(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goToSection(pageSections.length - 1);
    }
  });

  // ===== SCROLL CUE (hidden on gate and on the final section) =====
  function getLastSectionCode() {
    const mainSections = sections.filter((s) => s.getAttribute("data-section") !== "00");
    if (mainSections.length === 0) return "01";
    return mainSections[mainSections.length - 1].getAttribute("data-section") || "01";
  }

  function updateScrollCue() {
    if (!hudScroll) return;
    const onLast = currentSectionCode === getLastSectionCode();
    hudScroll.hidden = !isUnlocked || onLast;
  }

  // ===== 3-LAYER PARALLAX (pointer + optional mobile gyro) =====
  const parallax = {
    targetX: 0,
    targetY: 0,
    currX: 0,
    currY: 0
  };

  window.addEventListener("pointermove", (e) => {
    if (prefersReduced()) return;
    const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    parallax.targetX = Math.max(-1, Math.min(1, nx));
    parallax.targetY = Math.max(-1, Math.min(1, ny));
  }, { passive: true });

  window.addEventListener("pointerleave", () => {
    parallax.targetX = 0;
    parallax.targetY = 0;
  }, { passive: true });

  if (CONFIG.parallax.enableGyro && typeof window.DeviceOrientationEvent !== "undefined") {
    const canAutoListen = typeof window.DeviceOrientationEvent.requestPermission !== "function";
    if (canAutoListen) {
      window.addEventListener("deviceorientation", (e) => {
        if (prefersReduced() || isTabHidden) return;
        if (e.gamma === null || e.beta === null) return;
        const max = CONFIG.parallax.gyroMaxDeg;
        parallax.targetX = Math.max(-1, Math.min(1, e.gamma / max));
        parallax.targetY = Math.max(-1, Math.min(1, (e.beta - 45) / max));
      }, { passive: true });
    }
  }

  function applyParallax() {
    if (prefersReduced()) return;
    const s = CONFIG.parallax.smoothing;
    parallax.currX += (parallax.targetX - parallax.currX) * s;
    parallax.currY += (parallax.targetY - parallax.currY) * s;

    const factor = isLowQuality ? 0.45 : 1;
    const px = parallax.currX * factor;
    const py = parallax.currY * factor;

    if (parallaxLayers.bg) {
      parallaxLayers.bg.style.transform =
        `translate3d(${(-px * CONFIG.parallax.bgStrength).toFixed(2)}px, ${(-py * CONFIG.parallax.bgStrength * 0.7).toFixed(2)}px, 0)`;
    }
    if (isUnlocked && activeSections.has("01")) {
      if (parallaxLayers.text) {
        parallaxLayers.text.style.transform =
          `translate3d(${(px * CONFIG.parallax.textStrength).toFixed(2)}px, ${(py * CONFIG.parallax.textStrength * 0.6).toFixed(2)}px, 0)`;
      }
      if (heroNameEl) {
        const rx = (-py * CONFIG.embers.tiltMaxDegX).toFixed(2);
        const ry = (px * CONFIG.embers.tiltMaxDegY).toFixed(2);
        heroNameEl.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
      if (parallaxLayers.person) {
        parallaxLayers.person.style.transform =
          `translate3d(${(px * CONFIG.parallax.personStrength).toFixed(2)}px, ${(py * CONFIG.parallax.personStrength * 0.35).toFixed(2)}px, 0)`;
      }
    }
    if (sealStage && !isUnlocked && !isUnlocking) {
      sealStage.style.transform =
        `translate3d(${(px * 9).toFixed(2)}px, ${(py * 7).toFixed(2)}px, 0)`;
    }

    // Part 2 cutout parallax only when section is on-screen (cached refs, zero DOM query per frame)
    if (isUnlocked) {
      if (activeSections.has("02") && parallaxItems.origin) {
        parallaxItems.origin.style.transform =
          `translate3d(${(px * CONFIG.part2.originParallax).toFixed(2)}px, ${(py * CONFIG.part2.originParallax * 0.5).toFixed(2)}px, 0)`;
      }
      if (activeSections.has("04") && parallaxItems.archive) {
        parallaxItems.archive.style.transform =
          `translate3d(${(px * CONFIG.part2.archiveParallax).toFixed(2)}px, ${(py * CONFIG.part2.archiveParallax * 0.45).toFixed(2)}px, 0)`;
      }
      if (activeSections.has("05") && parallaxItems.sphere) {
        parallaxItems.sphere.style.transform =
          `translate3d(${(px * CONFIG.part2.sphereParallax).toFixed(2)}px, ${(py * CONFIG.part2.sphereParallax * 0.5).toFixed(2)}px, 0)`;
      }
    }
  }

  // ===== REALISTIC BLACK BAT SILHOUETTES (SVG pool + perched-then-startled) =====
  const BAT_SVG_MARKUP = `
    <svg class="bat-svg" viewBox="0 0 120 56" aria-hidden="true">
      <g class="bat-wing bat-wing-l">
        <path d="M58 28 C48 16, 36 8, 22 4 C20 14, 15 20, 4 19 C11 26, 13 33, 12 40 C22 33, 30 35, 36 44 C41 35, 49 34, 58 34 Z"/>
      </g>
      <g class="bat-wing bat-wing-r">
        <path d="M62 28 C72 16, 84 8, 98 4 C100 14, 105 20, 116 19 C109 26, 107 33, 108 40 C98 33, 90 35, 84 44 C79 35, 71 34, 62 34 Z"/>
      </g>
      <path class="bat-body" d="M60 19 L57 14 L56 20 C54 22, 54 26, 55 30 L60 40 L65 30 C66 26, 66 22, 64 20 L63 14 Z"/>
    </svg>
  `;

  const PERCH_SPOTS = [
    { xPct: 16, yPct: 33 },
    { xPct: 84, yPct: 26 },
    { xPct: 11, yPct: 62 },
    { xPct: 87, yPct: 58 }
  ];

  const bats = [];

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function createBatPool() {
    if (!batBackLayer || !batFrontLayer) return;
    batBackLayer.innerHTML = "";
    batFrontLayer.innerHTML = "";
    bats.length = 0;

    const count = isLowQuality ? CONFIG.bats.lowCount : CONFIG.bats.normalCount;
    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.className = "bat-entity";
      el.innerHTML = BAT_SVG_MARKUP;
      batBackLayer.appendChild(el);
      bats.push({
        el,
        mode: "idle",
        waitMs: rand(400, CONFIG.bats.maxIntervalMs * 0.65),
        elapsed: 0,
        duration: 5000,
        startX: 0,
        startY: 0,
        endX: 0,
        endY: 0,
        arcY: 0,
        size: 46,
        alpha: 0.78,
        facing: 1,
        perchX: 0,
        perchY: 0
      });
    }
  }

  function spawnBatFlight(bat, fromPerch = false) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const isFront = !fromPerch && Math.random() < CONFIG.bats.frontChance && !isLowQuality;
    const targetLayer = isFront ? batFrontLayer : batBackLayer;
    if (bat.el.parentElement !== targetLayer) {
      targetLayer.appendChild(bat.el);
    }

    const size = fromPerch
      ? rand(32, 46)
      : isFront
        ? rand(CONFIG.bats.maxSizePx * 0.78, CONFIG.bats.maxSizePx)
        : rand(CONFIG.bats.minSizePx, CONFIG.bats.maxSizePx * 0.72);

    bat.size = size;
    bat.el.style.width = `${size.toFixed(0)}px`;
    bat.el.style.height = `${(size * 0.46).toFixed(0)}px`;
    bat.el.style.setProperty("--flap-ms", `${Math.round(rand(220, 340))}ms`);

    bat.alpha = isFront ? rand(0.75, 0.94) : rand(0.45, 0.8);
    bat.duration = rand(CONFIG.bats.minDurationMs, CONFIG.bats.maxDurationMs) * (fromPerch ? 0.68 : 1);
    bat.elapsed = 0;

    if (fromPerch) {
      const goRight = bat.perchX < w * 0.5;
      bat.startX = bat.perchX;
      bat.startY = bat.perchY;
      bat.endX = goRight ? w + size * 2 : -size * 2;
      bat.endY = rand(h * 0.04, h * 0.34);
      bat.arcY = -rand(28, 70);
      bat.facing = goRight ? 1 : -1;
    } else {
      const goRight = Math.random() > 0.5;
      bat.startX = goRight ? -size * 2 : w + size * 2;
      bat.endX = goRight ? w + size * 2 : -size * 2;
      // Keep bats framing upper/mid corridor rather than blocking face/bottom copy
      bat.startY = rand(h * 0.08, h * 0.54);
      bat.endY = rand(h * 0.06, h * 0.48);
      bat.arcY = rand(-56, 48);
      bat.facing = goRight ? 1 : -1;
    }

    bat.mode = "flying";
    bat.el.classList.remove("is-perched");
    bat.el.classList.add("is-flying");
  }

  function spawnBatPerch(bat) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const spot = PERCH_SPOTS[Math.floor(Math.random() * PERCH_SPOTS.length)];
    if (bat.el.parentElement !== batBackLayer) {
      batBackLayer.appendChild(bat.el);
    }

    bat.size = rand(30, 42);
    bat.perchX = (spot.xPct / 100) * w;
    bat.perchY = (spot.yPct / 100) * h;
    bat.alpha = rand(0.55, 0.78);
    bat.elapsed = 0;
    bat.duration = rand(CONFIG.bats.perchMinWaitMs, CONFIG.bats.perchMaxWaitMs);
    bat.mode = "perched";

    bat.el.style.width = `${bat.size.toFixed(0)}px`;
    bat.el.style.height = `${(bat.size * 0.46).toFixed(0)}px`;
    bat.el.classList.remove("is-flying");
    bat.el.classList.add("is-perched");
    bat.el.style.opacity = bat.alpha.toFixed(2);
    bat.el.style.transform = `translate3d(${bat.perchX.toFixed(1)}px, ${bat.perchY.toFixed(1)}px, 0) scaleY(-1)`;
  }

  function stepBats(dtMs) {
    if (prefersReduced()) return;
    bats.forEach((bat) => {
      if (bat.mode === "idle") {
        bat.waitMs -= dtMs;
        if (bat.waitMs <= 0) {
          if (Math.random() < CONFIG.bats.perchChance) {
            spawnBatPerch(bat);
          } else {
            spawnBatFlight(bat, false);
          }
        }
        return;
      }

      bat.elapsed += dtMs;
      if (bat.mode === "perched") {
        if (bat.elapsed >= bat.duration) {
          spawnBatFlight(bat, true);
        }
        return;
      }

      if (bat.mode === "flying") {
        const t = Math.min(1, bat.elapsed / bat.duration);
        const x = bat.startX + (bat.endX - bat.startX) * t;
        const yBase = bat.startY + (bat.endY - bat.startY) * t;
        const yArc = Math.sin(t * Math.PI) * bat.arcY;
        const bob = Math.sin(t * Math.PI * 6) * 5;
        const scale = 0.88 + Math.sin(t * Math.PI) * 0.24;
        const fade = t < 0.08 ? t / 0.08 : t > 0.92 ? (1 - t) / 0.08 : 1;

        bat.el.style.opacity = (bat.alpha * fade).toFixed(2);
        bat.el.style.transform =
          `translate3d(${x.toFixed(1)}px, ${(yBase + yArc + bob).toFixed(1)}px, 0) scaleX(${bat.facing}) scale(${scale.toFixed(2)})`;

        if (t >= 1) {
          bat.mode = "idle";
          bat.el.classList.remove("is-flying", "is-perched");
          bat.el.style.opacity = "0";
          bat.waitMs = rand(CONFIG.bats.minIntervalMs, CONFIG.bats.maxIntervalMs);
        }
      }
    });
  }

  // ===== DUST PARTICLES (compact beam-box canvas, strict DPR=1, throttled redraw) =====
  let dustCtx = dustCanvas ? dustCanvas.getContext("2d") : null;
  let dustW = 0;
  let dustH = 0;
  let dustParticles = [];
  let lastDustDrawMs = 0;

  function resizeDustCanvas() {
    if (!dustCanvas || !dustCtx) return;
    const dpr = Math.min(CONFIG.dust.maxDpr, 1);
    const rectW = Math.max(1, Math.round(dustCanvas.clientWidth || window.innerWidth * 0.3));
    const rectH = Math.max(1, Math.round(dustCanvas.clientHeight || window.innerHeight * 0.7));
    dustW = rectW;
    dustH = rectH;
    dustCanvas.width = Math.round(dustW * dpr);
    dustCanvas.height = Math.round(dustH * dpr);
    dustCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createDustPool() {
    const count = isLowQuality ? CONFIG.dust.lowParticles : CONFIG.dust.normalParticles;
    dustParticles = [];
    for (let i = 0; i < count; i++) {
      dustParticles.push(makeDustParticle(true));
    }
  }

  function makeDustParticle(randomY) {
    return {
      x: Math.random() * (dustW || 240),
      y: randomY ? Math.random() * (dustH || 400) : (dustH || 400) + 8,
      r: rand(CONFIG.dust.minSizePx, CONFIG.dust.maxSizePx),
      vy: -rand(CONFIG.dust.minSpeedY, CONFIG.dust.maxSpeedY),
      vx: rand(-CONFIG.dust.maxDriftX, CONFIG.dust.maxDriftX),
      alpha: rand(0.18, 0.52),
      phase: rand(0, Math.PI * 2)
    };
  }

  function stepDust(nowMs) {
    if (!dustCtx || prefersReduced() || dustW === 0 || dustH === 0) return;
    const interval = isLowQuality ? CONFIG.dust.redrawIntervalMs * 2 : CONFIG.dust.redrawIntervalMs;
    if (nowMs - lastDustDrawMs < interval) return;
    lastDustDrawMs = nowMs;
    const nowSec = nowMs / 1000;

    dustCtx.clearRect(0, 0, dustW, dustH);
    for (let i = 0; i < dustParticles.length; i++) {
      const p = dustParticles[i];
      p.x += p.vx + Math.sin(nowSec * 0.6 + p.phase) * 0.08;
      p.y += p.vy * 1.8;
      if (p.y < -8 || p.x < -8 || p.x > dustW + 8) {
        dustParticles[i] = makeDustParticle(false);
        continue;
      }
      // Soft edge fade horizontally inside the beam box (no clip-path needed)
      const edgeFade = Math.max(0, Math.min(1, Math.min(p.x, dustW - p.x) / (dustW * 0.22)));
      const vertFade = Math.max(0, Math.min(1, (dustH - p.y) / (dustH * 0.28)));
      const twinkle = 0.72 + Math.sin(nowSec * 1.4 + p.phase) * 0.28;
      const a = p.alpha * twinkle * edgeFade * vertFade;
      if (a <= 0.02) continue;
      dustCtx.fillStyle = `rgba(216, 228, 236, ${a.toFixed(3)})`;
      dustCtx.beginPath();
      dustCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      dustCtx.fill();
    }
  }

  // ===== METALLIC SHIMMER WAVE (opacity-only, paused when Hero is offscreen) =====
  let shimmerTimer = null;

  function triggerShimmerWave() {
    if (isTabHidden || !isUnlocked || !activeSections.has("01") || prefersReduced() || heroChars.length === 0) return;
    heroChars.forEach((ch, idx) => {
      ch.classList.remove("is-glint");
      window.setTimeout(() => {
        if (!isTabHidden && isUnlocked && activeSections.has("01")) ch.classList.add("is-glint");
      }, idx * CONFIG.shimmer.letterStaggerMs);
      window.setTimeout(() => {
        ch.classList.remove("is-glint");
      }, idx * CONFIG.shimmer.letterStaggerMs + 1050);
    });
  }

  function scheduleShimmerWave(first = false) {
    if (shimmerTimer) window.clearTimeout(shimmerTimer);
    if (prefersReduced()) return;
    const wait = first ? 1800 : CONFIG.shimmer.nameIntervalMs;
    shimmerTimer = window.setTimeout(() => {
      triggerShimmerWave();
      scheduleShimmerWave(false);
    }, wait);
  }

  // ===== LOCAL CLOCK + INTERNAL ADAPTIVE FPS CHECK (not shown publicly) =====
  let fpsFrameCount = 0;
  let fpsWindowStart = performance.now();
  let consecutiveLowFps = 0;

  function updateClockTelemetry() {
    if (!telTime) return;
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    const ss = String(d.getSeconds()).padStart(2, "0");
    telTime.textContent = `${hh}:${mm}:${ss}`;
  }

  function sampleFps(now) {
    fpsFrameCount++;
    const elapsed = now - fpsWindowStart;
    if (elapsed >= CONFIG.quality.fpsWindowMs) {
      const measured = Math.round((fpsFrameCount * 1000) / elapsed);
      fpsFrameCount = 0;
      fpsWindowStart = now;

      // Auto downgrade quality silently if FPS stays consistently low
      if (!isLowQuality && !prefersReduced() && measured > 0 && measured < CONFIG.quality.lowFpsThreshold) {
        consecutiveLowFps++;
        if (consecutiveLowFps >= CONFIG.quality.dropsBeforeLow) {
          isLowQuality = true;
          body.classList.add("quality-low");
          createBatPool();
          createDustPool();
          createEmberPool();
        }
      } else {
        consecutiveLowFps = 0;
      }
    }
  }

  // ===== MAIN UNIFIED RAF LOOP =====
  function tick(now) {
    if (isTabHidden) {
      mainRafId = null;
      return;
    }

    const dtMs = Math.min(80, Math.max(0, now - lastFrameTime));
    const dtSec = dtMs / 1000;
    lastFrameTime = now;

    // 1. Gate seal idle spin, keyboard fill, or spring snap-back
    if (!isUnlocked && !isUnlocking) {
      if (!prefersReduced()) {
        sealState.idleDeg = (sealState.idleDeg + CONFIG.seal.idleSpinDegPerSec * dtSec) % 360;
      }

      if (sealState.keyHeld) {
        const add = CONFIG.seal.keyFillPctPerSec * dtSec;
        sealState.progressPct = Math.min(100, sealState.progressPct + add);
        sealState.visualDeg += (add / 100) * CONFIG.seal.turnsToUnlock * 360;
        triggerHapticTick(sealState.progressPct);
        if (sealState.progressPct >= 100) {
          completeUnlock(false);
        }
      } else if (sealState.fpHeld) {
        const fillPerSec = 100 / (CONFIG.seal.fpHoldDurationMs / 1000);
        const add = fillPerSec * dtSec;
        sealState.progressPct = Math.min(100, sealState.progressPct + add);
        const t = sealState.progressPct / 100;
        // Seal accelerates smoothly while fingerprint pad is held
        const spinDegPerSec = 95 + t * t * 760;
        sealState.visualDeg += spinDegPerSec * dtSec;
        triggerHapticTick(sealState.progressPct);
        if (sealState.progressPct >= 100) {
          completeUnlock(false);
        }
      } else if (!sealState.dragging && sealState.progressPct > 0) {
        const drop = CONFIG.seal.snapBackPctPerSec * dtSec;
        sealState.progressPct = Math.max(0, sealState.progressPct - drop);
        sealState.visualDeg *= Math.pow(0.25, dtSec);
        sealState.lastVibeStep = Math.floor(sealState.progressPct / CONFIG.seal.vibrateStepPct);
      }

      const isTurning = sealState.dragging || sealState.keyHeld || sealState.fpHeld;
      updateHum(isTurning, sealState.progressPct);
      if (isTurning && sealState.progressPct > 0) {
        const tickGap = CONFIG.sound.tickMaxMs - (sealState.progressPct / 100) * (CONFIG.sound.tickMaxMs - CONFIG.sound.tickMinMs);
        if (now - lastTickSoundMs >= tickGap) {
          lastTickSoundMs = now;
          playClockTick(sealState.progressPct);
        }
      }

      updateSealUI();
    } else {
      stopHum();
    }

    // 2. Living scene updates (embers run ONLY while Hero 01 is visible)
    applyParallax();
    stepBats(dtMs);
    stepDust(now);
    stepEmbers(now);

    // 3. Honest FPS measurement
    sampleFps(now);

    mainRafId = window.requestAnimationFrame(tick);
  }

  // ===== HERO RISING EMBERS & SPARKS (strict DPR=1, throttled ~30fps, Hero 01 ONLY) =====
  let emberCtx = emberCanvas ? emberCanvas.getContext("2d") : null;
  let emberW = 0;
  let emberH = 0;
  let emberPool = [];
  let lastEmberDrawMs = 0;

  function resizeEmberCanvas() {
    if (!emberCanvas || !emberCtx) return;
    const dpr = Math.min(CONFIG.embers.maxDpr, 1);
    const w = Math.max(1, Math.round(emberCanvas.clientWidth || window.innerWidth));
    const h = Math.max(1, Math.round(emberCanvas.clientHeight || window.innerHeight * 0.56));
    emberW = w;
    emberH = h;
    emberCanvas.width = Math.round(emberW * dpr);
    emberCanvas.height = Math.round(emberH * dpr);
    emberCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeEmber(randomY) {
    const isSpark = Math.random() > 0.72;
    return {
      x: (0.14 + Math.random() * 0.72) * (emberW || 360),
      y: randomY ? Math.random() * (emberH || 300) : (emberH || 300) * (0.76 + Math.random() * 0.22),
      r: isSpark ? rand(0.9, 1.6) : rand(1.3, 2.5),
      vy: isSpark ? -rand(0.95, 1.75) : -rand(0.32, 0.78),
      vx: rand(-0.28, 0.28),
      life: randomY ? Math.random() : 0,
      decay: isSpark ? rand(0.012, 0.024) : rand(0.005, 0.011),
      phase: rand(0, Math.PI * 2),
      hue: isSpark ? "#ffd18b" : (Math.random() > 0.5 ? "#e07d38" : "#b08d57")
    };
  }

  function createEmberPool() {
    const count = isLowQuality ? CONFIG.embers.lowCount : CONFIG.embers.normalCount;
    emberPool = [];
    for (let i = 0; i < count; i++) {
      emberPool.push(makeEmber(true));
    }
  }

  function stepEmbers(nowMs) {
    if (!emberCtx || prefersReduced() || !isUnlocked || !activeSections.has("01")) return;
    if (emberW === 0 || emberH === 0) return;
    const interval = isLowQuality ? CONFIG.embers.redrawIntervalMs * 2 : CONFIG.embers.redrawIntervalMs;
    if (nowMs - lastEmberDrawMs < interval) return;
    lastEmberDrawMs = nowMs;
    const t = nowMs / 1000;

    emberCtx.clearRect(0, 0, emberW, emberH);
    for (let i = 0; i < emberPool.length; i++) {
      const e = emberPool[i];
      e.x += e.vx + Math.sin(t * 1.9 + e.phase) * 0.3;
      e.y += e.vy;
      e.life += e.decay;
      if (e.life >= 1 || e.y < -8) {
        emberPool[i] = makeEmber(false);
        continue;
      }
      const alpha = e.life < 0.15 ? e.life / 0.15 : (1 - e.life);
      emberCtx.globalAlpha = Math.max(0, Math.min(0.9, alpha * 0.85));
      emberCtx.fillStyle = e.hue;
      emberCtx.beginPath();
      emberCtx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      emberCtx.fill();
    }
    emberCtx.globalAlpha = 1;
  }

  function startLoop() {
    if (mainRafId !== null || isTabHidden) return;
    lastFrameTime = performance.now();
    fpsFrameCount = 0;
    fpsWindowStart = lastFrameTime;
    mainRafId = window.requestAnimationFrame(tick);
  }

  // ===== VISIBILITY PAUSE (saves battery/CPU when tab hidden) =====
  document.addEventListener("visibilitychange", () => {
    isTabHidden = document.hidden;
    body.classList.toggle("is-paused", isTabHidden);
    if (isTabHidden) {
      stopHum();
      if (mainRafId !== null) {
        window.cancelAnimationFrame(mainRafId);
        mainRafId = null;
      }
      if (shimmerTimer) {
        window.clearTimeout(shimmerTimer);
        shimmerTimer = null;
      }
    } else {
      startLoop();
      if (isUnlocked) scheduleShimmerWave(false);
    }
  });

  // ===== RESIZE HANDLER =====
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resizeDustCanvas();
      resizeEmberCanvas();
      updateScrollCue();
      layoutDoors();
    }, 120);
  }, { passive: true });

  // ===== SECTION 03: 3D DOOR CAROUSEL =====
  const doorStage = document.getElementById("doorStage");
  const doorTrack = document.getElementById("doorTrack");
  const orbitHint = document.getElementById("orbitHint");
  const orbitThumb = document.getElementById("orbitThumb");
  const orbitDots = Array.from(document.querySelectorAll(".orbit-dot"));

  const carousel = {
    activeIdx: 0,      // 0 = THE AFTAB ARCHIVE center default
    dragOffsetPx: 0,
    isDragging: false,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    didMove: false,
    pointerId: null
  };

  let doorCards = [];

  function buildDoors() {
    if (!doorTrack) return;
    doorTrack.innerHTML = "";
    doorCards = [];
    root.style.setProperty("--door-speed-ms", `${CONFIG.ecosystem.rotateSpeedMs}ms`);

    CONFIG.ecosystem.doors.forEach((door, idx) => {
      const card = document.createElement("div");
      card.className = "door-card" + (door.id === "archive" ? " is-archive" : "");
      card.setAttribute("data-door-idx", String(idx));

      const link = document.createElement("a");
      link.className = "door-link";
      link.href = door.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `${door.num} ${door.title} — ${door.urlLabel}`);

      const glow = document.createElement("span");
      glow.className = "door-glow";
      glow.setAttribute("aria-hidden", "true");

      const wrap = document.createElement("div");
      wrap.className = "door-img-wrap";

      const img = document.createElement("img");
      img.className = "door-img";
      img.src = door.img;
      img.width = door.w;
      img.height = door.h;
      img.alt = door.title;
      img.loading = "lazy";
      img.decoding = "async";
      wrap.appendChild(img);

      if (door.isFrame) {
        const portal = document.createElement("div");
        portal.className = "ink-portal";
        portal.setAttribute("aria-hidden", "true");
        portal.innerHTML =
          '<span class="ink-swirl ink-swirl-1"></span>' +
          '<span class="ink-swirl ink-swirl-2"></span>' +
          '<img src="assets/logo-bat.webp" width="900" height="482" alt="" class="ink-logo-bat" loading="lazy" decoding="async">' +
          '<svg class="ink-stroke-svg" viewBox="0 0 120 76">' +
            '<path class="ink-path-base" d="M12 44 C26 12, 48 12, 60 38 C72 64, 94 64, 108 32 C98 16, 76 18, 60 38 C44 58, 22 60, 12 44 Z"/>' +
            '<path class="ink-path-glow" d="M12 44 C26 12, 48 12, 60 38 C72 64, 94 64, 108 32"/>' +
          '</svg>' +
          '<span class="ink-nib-wrap">' +
            '<svg class="ink-nib-svg" viewBox="0 0 32 40">' +
              '<path fill="#b08d57" d="M16 2 L27 22 L20 34 L12 34 L5 22 Z"/>' +
              '<path fill="#7a5f38" d="M16 2 L27 22 L16 22 Z"/>' +
              '<line x1="16" y1="2" x2="16" y2="21" stroke="#05080c" stroke-width="1.6"/>' +
              '<circle cx="16" cy="21" r="2.2" fill="#05080c"/>' +
              '<rect x="11" y="34" width="10" height="4" fill="#d7b780"/>' +
            '</svg>' +
          '</span>' +
          '<span class="ink-page ink-page-1"></span>' +
          '<span class="ink-page ink-page-2"></span>' +
          '<span class="ink-page ink-page-3"></span>';
        wrap.appendChild(portal);
      }

      const cap = document.createElement("div");
      cap.className = "door-caption";
      cap.innerHTML =
        `<span class="door-num">${door.num} //</span>` +
        `<span class="door-title">${door.title}</span>` +
        `<span class="door-url">${door.urlLabel}</span>`;

      link.appendChild(glow);
      link.appendChild(wrap);
      card.appendChild(link);
      card.appendChild(cap);

      link.addEventListener("click", (e) => {
        if (carousel.didMove) {
          e.preventDefault();
          return;
        }
        if (idx !== carousel.activeIdx) {
          e.preventDefault();
          setActiveDoor(idx);
        }
      });

      doorTrack.appendChild(card);
      doorCards.push(card);
    });

    layoutDoors();
  }

  function getRelativeSlot(idx, activeIdx) {
    if (idx === activeIdx) return 0; // Center
    if (idx === (activeIdx + 1) % 3) return -1; // Left
    return 1; // Right
  }

  function layoutDoors() {
    if (doorCards.length === 0) return;
    const isMobile = window.innerWidth <= 768;
    const spreadX = isMobile ? Math.min(window.innerWidth * 0.30, 114) : Math.min(window.innerWidth * 0.25, 320);
    const sideZ = 0; // Keep >= 0 so Chromium 3D hit-testing never swallows side-door taps/clicks
    const focusedZ = isMobile ? 80 : 120;
    const sideRot = isMobile ? 24 : 24;
    const dragNorm = carousel.dragOffsetPx / Math.max(120, CONFIG.ecosystem.dragPxPerDoor);

    doorCards.forEach((card, idx) => {
      const slot = getRelativeSlot(idx, carousel.activeIdx);
      const isFocused = slot === 0;
      const shiftX = slot * spreadX + dragNorm * (spreadX * 0.45);
      const rotY = slot * -sideRot + dragNorm * 8;
      const z = isFocused ? focusedZ : sideZ;
      const scale = isFocused ? (isMobile ? 0.94 : 0.96) : (isMobile ? 0.72 : 0.78);

      card.classList.toggle("is-focused", isFocused);
      card.style.zIndex = isFocused ? "4" : "2";
      card.style.transform =
        `translate3d(calc(-50% + ${shiftX.toFixed(1)}px), -50%, ${z}px) rotateY(${rotY.toFixed(1)}deg) scale(${scale})`;

      const link = card.querySelector(".door-link");
      if (link) {
        link.tabIndex = isFocused ? 0 : -1;
      }
    });

    const numStr = String(carousel.activeIdx + 1).padStart(2, "0");
    if (orbitHint) {
      orbitHint.textContent = `[ ${numStr} / 03 - DRAG TO ORBIT ]`;
    }

    orbitDots.forEach((dot, i) => {
      const active = i === carousel.activeIdx;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", active ? "true" : "false");
    });

    if (orbitThumb) {
      orbitThumb.setAttribute("data-pos", String(carousel.activeIdx));
    }
  }

  function setActiveDoor(idx) {
    carousel.activeIdx = ((idx % 3) + 3) % 3;
    carousel.dragOffsetPx = 0;
    layoutDoors();
  }

  if (doorStage) {
    let capturedPointer = false;

    doorStage.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      carousel.isDragging = true;
      carousel.didMove = false;
      capturedPointer = false;
      carousel.startX = e.clientX;
      carousel.lastX = e.clientX;
      carousel.lastTime = performance.now();
      carousel.velocityX = 0;
      carousel.pointerId = e.pointerId;
    });

    doorStage.addEventListener("pointermove", (e) => {
      if (!carousel.isDragging || e.pointerId !== carousel.pointerId) return;
      const dx = e.clientX - carousel.startX;
      if (Math.abs(dx) > 8) {
        carousel.didMove = true;
        if (!capturedPointer) {
          capturedPointer = true;
          doorStage.classList.add("is-dragging");
          try { doorStage.setPointerCapture(e.pointerId); } catch {}
        }
      }
      if (!carousel.didMove) return;
      const now = performance.now();
      const dt = Math.max(8, now - carousel.lastTime);
      carousel.velocityX = (e.clientX - carousel.lastX) / dt;
      carousel.lastX = e.clientX;
      carousel.lastTime = now;
      carousel.dragOffsetPx = Math.max(-220, Math.min(220, dx));
      layoutDoors();
    });

    function endDoorDrag(e) {
      if (!carousel.isDragging) return;
      if (e && carousel.pointerId !== null && e.pointerId !== carousel.pointerId) return;
      const wasDrag = carousel.didMove;
      carousel.isDragging = false;
      capturedPointer = false;
      doorStage.classList.remove("is-dragging");

      if (wasDrag) {
        // Inertia projection + snap
        const projected = carousel.dragOffsetPx + carousel.velocityX * 140;
        if (projected > 55) {
          setActiveDoor(carousel.activeIdx + 1);
        } else if (projected < -55) {
          setActiveDoor(carousel.activeIdx + 2);
        } else {
          setActiveDoor(carousel.activeIdx);
        }
      }
      carousel.pointerId = null;
      window.setTimeout(() => { carousel.didMove = false; }, 60);
    }

    doorStage.addEventListener("pointerup", endDoorDrag);
    doorStage.addEventListener("pointercancel", endDoorDrag);

    doorStage.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setActiveDoor(carousel.activeIdx + 2);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setActiveDoor(carousel.activeIdx + 1);
      }
    });
  }

  orbitDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = parseInt(dot.getAttribute("data-door-idx") || "0", 10);
      setActiveDoor(idx);
    });
  });

  // Sync standalone section CTAs from CONFIG
  const archiveLink = document.getElementById("archiveLink");
  const archiveDoor = CONFIG.ecosystem.doors.find((d) => d.id === "archive");
  if (archiveLink && archiveDoor) archiveLink.href = archiveDoor.href;

  const orbitLink = document.getElementById("orbitLink");
  const orbitDoor = CONFIG.ecosystem.doors.find((d) => d.id === "orbit");
  if (orbitLink && orbitDoor) orbitLink.href = orbitDoor.href;

  // ===== SECTION 07: MIND GLASS LENS FOCUS =====
  const mindThemes = Array.from(document.querySelectorAll(".mind-theme"));
  const mindLens = document.getElementById("mindLens");

  function setMindFocus(idx) {
    mindThemes.forEach((el, i) => {
      el.classList.toggle("is-focus", i === idx);
    });
    if (mindLens) {
      const yOffsets = [-56, 0, 56];
      const y = yOffsets[idx] || 0;
      mindLens.style.transform = `translate3d(-50%, calc(-50% + ${y}px), 0)`;
    }
  }

  mindThemes.forEach((el, idx) => {
    el.addEventListener("pointerenter", () => setMindFocus(idx));
    el.addEventListener("focus", () => setMindFocus(idx));
    el.addEventListener("click", () => setMindFocus(idx));
  });

  // ===== SECTION 08: INTERACTIVE TERMINAL =====
  const consoleOutput = document.getElementById("consoleOutput");
  const consoleForm = document.getElementById("consoleForm");
  const consoleInput = document.getElementById("consoleInput");
  const cmdChips = Array.from(document.querySelectorAll(".cmd-chip"));
  const cmdHistory = [];
  let cmdHistIdx = 0;

  const TERMINAL_COMMANDS = {
    help: [
      "Available commands:",
      "  help      — show this command index",
      "  whoami    — identity & discipline",
      "  projects  — deployed ecosystem links",
      "  arsenal   — core capabilities & ground work",
      "  contact   — direct reach channels",
      "  clear     — clear terminal buffer"
    ],
    whoami: [
      "Aftab Khan (AK) — India",
      "Cybersecurity Analyst • Penetration Tester • Builder",
      "BSc Computer Science • Malware Analysis • Secure Web + Android",
      "Motto: Break. Learn. Rebuild. // My life — my rule."
    ],
    projects: [
      "01 // THE AFTAB ARCHIVE — https://the-aftab-archive.vercel.app",
      "02 // ORBIT-AI          — https://github.com/aftabkhanldh/orbit-ai-releases",
      "03 // AFTAB ART BLOG    — https://aftab.art.blog"
    ],
    arsenal: [
      "• Penetration Testing (web, network, clear hardening reports)",
      "• Malware Analysis (static & dynamic inspection)",
      "• Secure Web + Android Builds (auth & row-level security)",
      "• AI Prompt Engineering (practical workflows with guardrails)",
      "Also: phone repair and unlocking, photography, financial advisory, cyber cafe operations."
    ],
    contact: [
      "Email     — help.24x7.ak@gmail.com",
      "WhatsApp  — +91 84375 19784 (wa.me/918437519784)",
      "Instagram — instagram.com/aftab.khan.in"
    ]
  };

  function appendTermLine(text, cls = "") {
    if (!consoleOutput) return;
    const div = document.createElement("div");
    if (cls) div.className = cls;
    div.textContent = text;
    consoleOutput.appendChild(div);
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
  }

  function runTerminalCmd(raw) {
    if (!consoleOutput) return;
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    cmdHistory.push(cmd);
    cmdHistIdx = cmdHistory.length;

    if (cmd === "clear") {
      consoleOutput.innerHTML = "";
      appendTermLine("Buffer cleared. Type 'help' or tap a chip.", "term-line-dim");
      return;
    }

    appendTermLine(`ak@void:~$ ${cmd}`, "term-line-cmd");
    const lines = TERMINAL_COMMANDS[cmd];
    if (lines) {
      lines.forEach((l) => appendTermLine(l));
    } else {
      appendTermLine(`command not found: ${cmd} — try 'help'`, "term-line-dim");
    }
  }

  if (consoleOutput) {
    appendTermLine("AK Shell ready. Tap a chip or type 'help'.", "term-line-dim");
  }

  if (consoleForm && consoleInput) {
    consoleForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runTerminalCmd(consoleInput.value);
      consoleInput.value = "";
    });

    consoleInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" && cmdHistory.length > 0) {
        e.preventDefault();
        cmdHistIdx = Math.max(0, cmdHistIdx - 1);
        consoleInput.value = cmdHistory[cmdHistIdx] || "";
      } else if (e.key === "ArrowDown" && cmdHistory.length > 0) {
        e.preventDefault();
        cmdHistIdx = Math.min(cmdHistory.length, cmdHistIdx + 1);
        consoleInput.value = cmdHistory[cmdHistIdx] || "";
      }
    });
  }

  cmdChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const cmd = chip.getAttribute("data-cmd") || "";
      runTerminalCmd(cmd);
      if (consoleInput) consoleInput.focus({ preventScroll: true });
    });
  });

  // ===== SECTION 09: INITIATE SIGNAL (WhatsApp with encodeURIComponent) =====
  const signalForm = document.getElementById("signalForm");
  const sigStatus = document.getElementById("sigStatus");

  if (signalForm) {
    signalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (signalForm.querySelector("#sigName")?.value || "").trim();
      const contact = (signalForm.querySelector("#sigContact")?.value || "").trim();
      const message = (signalForm.querySelector("#sigMessage")?.value || "").trim();
      if (!name || !contact || !message) return;

      const bodyText =
        `New Signal from Portfolio\n\n` +
        `Name: ${name}\n` +
        `Contact: ${contact}\n\n` +
        `Message:\n${message}`;
      const url = `https://wa.me/918437519784?text=${encodeURIComponent(bodyText)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      if (sigStatus) {
        sigStatus.textContent = "Signal prepared — WhatsApp opened in a new tab.";
      }
    });
  }

  // ===== BOOT =====
  buildBronzeDialRings();
  buildDoors();
  resizeDustCanvas();
  createDustPool();
  resizeEmberCanvas();
  createEmberPool();
  createBatPool();
  updateClockTelemetry();
  window.setInterval(() => {
    if (!isTabHidden) updateClockTelemetry();
  }, CONFIG.telemetry.clockIntervalMs);

  if (readUnlockedSession()) {
    revealHeroState(true);
  } else {
    setActiveRuler("00");
    updateSealUI();
  }

  updateScrollCue();
  startLoop();
})();
