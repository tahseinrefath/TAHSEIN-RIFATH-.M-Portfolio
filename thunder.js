/* =====================================================
   High-DPI Thunder & Lightning Engine
   Strikes directly over & around the Welcome & Hero text
   ===================================================== */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  function createBoltSegments(x1, y1, x2, y2, displace, depth = 0) {
    if (displace < 3.5 || depth > 6) {
      return [{ x1, y1, x2, y2, depth }];
    }
    const midX = (x1 + x2) / 2 + (Math.random() - 0.5) * displace;
    const midY = (y1 + y2) / 2 + (Math.random() - 0.5) * displace * 0.7;
    let segs = [
      ...createBoltSegments(x1, y1, midX, midY, displace * 0.55, depth + 1),
      ...createBoltSegments(midX, midY, x2, y2, displace * 0.55, depth + 1)
    ];
    if (depth < 3 && Math.random() < 0.42) {
      const angle = (Math.random() - 0.5) * 1.35;
      const len = Math.hypot(x2 - x1, y2 - y1) * 0.58;
      const bx = midX + Math.sin(angle) * len;
      const by = midY + Math.cos(angle) * len;
      segs = segs.concat(createBoltSegments(midX, midY, bx, by, displace * 0.45, depth + 2));
    }
    return segs;
  }

  function drawBolt(ctx, segments, alpha, mainWidth = 1.9) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Deep emerald-green outer bloom
    ctx.globalAlpha = alpha * 0.34;
    ctx.strokeStyle = "#10b981";
    ctx.shadowColor = "#34d399";
    ctx.shadowBlur = 22;
    ctx.lineWidth = mainWidth * 3.0;
    ctx.beginPath();
    for (const s of segments) {
      if (s.depth <= 4) {
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(s.x2, s.y2);
      }
    }
    ctx.stroke();

    // Crisp electric mint-green arc
    ctx.globalAlpha = alpha * 0.85;
    ctx.strokeStyle = "#34d399";
    ctx.shadowBlur = 10;
    ctx.lineWidth = mainWidth * 1.25;
    ctx.beginPath();
    for (const s of segments) {
      ctx.moveTo(s.x1, s.y1);
      ctx.lineTo(s.x2, s.y2);
    }
    ctx.stroke();

    // Fine white-mint filament core
    ctx.globalAlpha = alpha * 0.95;
    ctx.strokeStyle = "#ecfdf5";
    ctx.shadowBlur = 3;
    ctx.lineWidth = mainWidth * 0.52;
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

  // ----- 1. Welcome Screen: Lightning Strikes Directly Over & Around Title Text -----
  const introEl = document.getElementById("intro");
  const introCanvas = document.getElementById("introThunderCanvas");
  const introHeading = introEl ? introEl.querySelector("h1") : null;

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

    function strikeIntroText(strong = false) {
      const box = introHeading
        ? introHeading.getBoundingClientRect()
        : { left: iw * 0.25, right: iw * 0.75, top: ih * 0.35, bottom: ih * 0.6, width: iw * 0.5, height: ih * 0.25 };

      const targetX = box.left + box.width * (0.15 + Math.random() * 0.7);
      const targetY = box.top + box.height * (0.2 + Math.random() * 0.6);
      const startX = targetX + (Math.random() - 0.5) * 180;

      // Top-down strike directly onto the heading text
      introBolts.push({
        segments: createBoltSegments(startX, -10, targetX, targetY, strong ? 110 : 75),
        alpha: strong ? 1.0 : 0.88,
        width: strong ? 3.0 : 2.1
      });
      // Horizontal/diagonal surface arc crawling across the text
      const arcEndX = box.left + box.width * (0.1 + Math.random() * 0.8);
      const arcEndY = box.top + box.height * (0.15 + Math.random() * 0.7);
      introBolts.push({
        segments: createBoltSegments(targetX, targetY, arcEndX, arcEndY, 48),
        alpha: strong ? 1.0 : 0.82,
        width: strong ? 2.2 : 1.6
      });

      if (strong) {
        // Exit bolt continuing down off-screen
        introBolts.push({
          segments: createBoltSegments(arcEndX, arcEndY, arcEndX + (Math.random() - 0.5) * 160, ih + 10, 95),
          alpha: 0.95,
          width: 2.6
        });
      }

      if (introHeading) {
        introHeading.classList.add("text-struck");
        setTimeout(() => introHeading.classList.remove("text-struck"), 220);
      }
      introFlash = strong ? 0.32 : 0.14;
    }

    setTimeout(() => strikeIntroText(false), 300);
    setTimeout(() => strikeIntroText(false), 1150);

    function triggerLightningClose() {
      if (closingTriggered) return;
      closingTriggered = true;
      strikeIntroText(true);
      introEl.classList.add("intro-lightning-flash");
      setTimeout(() => introEl.classList.add("intro-exit"), 240);
      setTimeout(() => { introRunning = false; }, 1150);
    }

    const autoTimer = setTimeout(triggerLightningClose, 2250);
    introEl.addEventListener("click", () => {
      clearTimeout(autoTimer);
      triggerLightningClose();
    });

    function renderIntro() {
      if (!introRunning) return;
      ictx.clearRect(0, 0, iw, ih);
      if (introFlash > 0.004) {
        ictx.fillStyle = `rgba(52, 211, 153, ${introFlash.toFixed(3)})`;
        ictx.fillRect(0, 0, iw, ih);
        introFlash *= 0.85;
      }
      introBolts = introBolts.filter((b) => b.alpha > 0.02);
      for (const b of introBolts) {
        drawBolt(ictx, b.segments, b.alpha, b.width);
        b.alpha *= 0.87;
      }
      requestAnimationFrame(renderIntro);
    }
    requestAnimationFrame(renderIntro);
  }

  // ----- 2. Hero Title: Realistic Lightning Arcs Over & Around Hero Text -----
  const heroTitle = document.querySelector(".hero-title");
  const heroCanvas = document.getElementById("heroThunderCanvas");
  if (heroTitle && heroCanvas) {
    const hctx = heroCanvas.getContext("2d");
    let hw = 0, hh = 0, hdpr = 1;
    let heroBolts = [];
    let nextHeroStrike = performance.now() + 1800;

    function resizeHeroCanvas() {
      const rect = heroTitle.getBoundingClientRect();
      hdpr = Math.min(window.devicePixelRatio || 1, 2.5);
      hw = Math.max(280, rect.width + 120);
      hh = Math.max(140, rect.height + 90);
      heroCanvas.width = Math.floor(hw * hdpr);
      heroCanvas.height = Math.floor(hh * hdpr);
      hctx.setTransform(hdpr, 0, 0, hdpr, 0, 0);
    }
    resizeHeroCanvas();
    window.addEventListener("resize", resizeHeroCanvas, { passive: true });

    function spawnHeroTextArc() {
      const x1 = 40 + Math.random() * (hw - 80);
      const y1 = 15 + Math.random() * 30;
      const x2 = 40 + Math.random() * (hw - 80);
      const y2 = hh - 20 - Math.random() * 35;
      heroBolts.push({
        segments: createBoltSegments(x1, y1, x2, y2, 54),
        alpha: 0.92,
        width: 1.9
      });
      heroTitle.classList.add("text-struck");
      setTimeout(() => heroTitle.classList.remove("text-struck"), 180);
    }

    function renderHero(now) {
      hctx.clearRect(0, 0, hw, hh);
      if (now >= nextHeroStrike) {
        spawnHeroTextArc();
        nextHeroStrike = now + 2600 + Math.random() * 3200;
      }
      heroBolts = heroBolts.filter((b) => b.alpha > 0.02);
      for (const b of heroBolts) {
        drawBolt(hctx, b.segments, b.alpha, b.width);
        b.alpha *= 0.86;
      }
      requestAnimationFrame(renderHero);
    }
    requestAnimationFrame(renderHero);
  }
})();
