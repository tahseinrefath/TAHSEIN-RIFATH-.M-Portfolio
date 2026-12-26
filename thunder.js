/* =====================================================
   High-DPI Thunder & Lightning Canvas Engine
   Renders realistic branching lightning bolts & storm glow
   ===================================================== */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  function createBoltSegments(x1, y1, x2, y2, displace, depth = 0) {
    if (displace < 4 || depth > 6) {
      return [{ x1, y1, x2, y2, depth }];
    }
    const midX = (x1 + x2) / 2 + (Math.random() - 0.5) * displace;
    const midY = (y1 + y2) / 2 + (Math.random() - 0.5) * displace * 0.65;
    let segs = [
      ...createBoltSegments(x1, y1, midX, midY, displace * 0.54, depth + 1),
      ...createBoltSegments(midX, midY, x2, y2, displace * 0.54, depth + 1)
    ];
    // Occasional realistic forked branch
    if (depth < 3 && Math.random() < 0.38) {
      const angle = (Math.random() - 0.5) * 1.1;
      const len = Math.hypot(x2 - x1, y2 - y1) * 0.55;
      const bx = midX + Math.sin(angle) * len;
      const by = midY + Math.cos(angle) * len;
      segs = segs.concat(createBoltSegments(midX, midY, bx, by, displace * 0.42, depth + 2));
    }
    return segs;
  }

  function drawBolt(ctx, segments, alpha, mainWidth = 2.4) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Outer electric violet-cyan halo
    ctx.globalAlpha = alpha * 0.42;
    ctx.strokeStyle = "#818cf8";
    ctx.shadowColor = "#38bdf8";
    ctx.shadowBlur = 24;
    ctx.lineWidth = mainWidth * 3.2;
    ctx.beginPath();
    for (const s of segments) {
      if (s.depth <= 4) {
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(s.x2, s.y2);
      }
    }
    ctx.stroke();

    // Inner bright cyan arc
    ctx.globalAlpha = alpha * 0.85;
    ctx.strokeStyle = "#38bdf8";
    ctx.shadowBlur = 12;
    ctx.lineWidth = mainWidth * 1.4;
    ctx.beginPath();
    for (const s of segments) {
      ctx.moveTo(s.x1, s.y1);
      ctx.lineTo(s.x2, s.y2);
    }
    ctx.stroke();

    // White-hot core
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = "#f8fafc";
    ctx.shadowBlur = 4;
    ctx.lineWidth = mainWidth * 0.65;
    ctx.beginPath();
    for (const s of segments) {
      if (s.depth <= 3) {
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(s.x2, s.y2);
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  // ----- 1. Ambient Background Storm Canvas -----
  const bgCanvas = document.getElementById("thunderCanvas");
  if (bgCanvas) {
    const ctx = bgCanvas.getContext("2d");
    let w = 0, h = 0, dpr = 1;
    let activeBolts = [];
    let flashAlpha = 0;
    let nextStrikeAt = performance.now() + 2600;

    function resizeBg() {
      dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      w = window.innerWidth;
      h = window.innerHeight;
      bgCanvas.width = Math.floor(w * dpr);
      bgCanvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeBg();
    window.addEventListener("resize", resizeBg, { passive: true });

    function spawnAmbientBolt() {
      const startX = w * (0.12 + Math.random() * 0.76);
      const endX = startX + (Math.random() - 0.5) * 220;
      const endY = h * (0.45 + Math.random() * 0.45);
      activeBolts.push({
        segments: createBoltSegments(startX, -10, endX, endY, 110),
        alpha: 0.75,
        width: 1.6
      });
      flashAlpha = 0.08;
    }

    function renderBg(now) {
      ctx.clearRect(0, 0, w, h);
      if (now >= nextStrikeAt) {
        spawnAmbientBolt();
        nextStrikeAt = now + 3800 + Math.random() * 4800;
      }
      if (flashAlpha > 0.002) {
        ctx.fillStyle = `rgba(56, 189, 248, ${flashAlpha.toFixed(3)})`;
        ctx.fillRect(0, 0, w, h);
        flashAlpha *= 0.88;
      }
      activeBolts = activeBolts.filter((b) => b.alpha > 0.02);
      for (const b of activeBolts) {
        drawBolt(ctx, b.segments, b.alpha, b.width);
        b.alpha *= 0.89;
      }
      requestAnimationFrame(renderBg);
    }
    requestAnimationFrame(renderBg);
  }

  // ----- 2. Welcome Screen Thunder & Lightning Closing Transition -----
  const introEl = document.getElementById("intro");
  const introCanvas = document.getElementById("introThunderCanvas");
  if (introEl && introCanvas) {
    const ictx = introCanvas.getContext("2d");
    let iw = 0, ih = 0, idpr = 1;
    let introBolts = [];
    let introFlash = 0;
    let closingTriggered = false;
    let introRunning = true;

    function resizeIntro() {
      idpr = Math.min(window.devicePixelRatio || 1, 2.5);
      iw = window.innerWidth;
      ih = window.innerHeight;
      introCanvas.width = Math.floor(iw * idpr);
      introCanvas.height = Math.floor(ih * idpr);
      ictx.setTransform(idpr, 0, 0, idpr, 0, 0);
    }
    resizeIntro();
    window.addEventListener("resize", resizeIntro, { passive: true });

    function strikeIntro(count = 1, strong = false) {
      for (let i = 0; i < count; i++) {
        const sx = iw * (0.18 + Math.random() * 0.64);
        const ex = sx + (Math.random() - 0.5) * 260;
        introBolts.push({
          segments: createBoltSegments(sx, -10, ex, ih * (strong ? 1.02 : 0.72), strong ? 150 : 105),
          alpha: strong ? 1.0 : 0.82,
          width: strong ? 3.2 : 2.1
        });
      }
      introFlash = strong ? 0.34 : 0.14;
    }

    // Initial dramatic welcome strike
    setTimeout(() => strikeIntro(1, false), 250);
    setTimeout(() => strikeIntro(1, false), 1150);

    function triggerLightningClose() {
      if (closingTriggered) return;
      closingTriggered = true;
      strikeIntro(2, true);
      introEl.classList.add("intro-lightning-flash");
      setTimeout(() => {
        introEl.classList.add("intro-exit");
      }, 220);
      setTimeout(() => {
        introRunning = false;
      }, 1100);
    }

    // Auto-close with cinematic lightning strike at ~2.3s, or click to trigger immediately
    const autoTimer = setTimeout(triggerLightningClose, 2250);
    introEl.addEventListener("click", () => {
      clearTimeout(autoTimer);
      triggerLightningClose();
    });

    function renderIntro() {
      if (!introRunning) return;
      ictx.clearRect(0, 0, iw, ih);
      if (introFlash > 0.004) {
        ictx.fillStyle = `rgba(125, 211, 252, ${introFlash.toFixed(3)})`;
        ictx.fillRect(0, 0, iw, ih);
        introFlash *= 0.85;
      }
      introBolts = introBolts.filter((b) => b.alpha > 0.02);
      for (const b of introBolts) {
        drawBolt(ictx, b.segments, b.alpha, b.width);
        b.alpha *= 0.88;
      }
      requestAnimationFrame(renderIntro);
    }
    requestAnimationFrame(renderIntro);
  }
})();
