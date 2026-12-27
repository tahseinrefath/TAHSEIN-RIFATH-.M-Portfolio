import { useEffect, useRef } from "react";

export default function BackgroundParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = 1;
    let rafId = null;
    let paused = document.hidden;

    let particles = [];
    let targetScrollY = window.scrollY || 0;
    let currentScrollY = targetScrollY;
    const mouse = { x: -9999, y: -9999, active: false };

    function getTargetCount(w) {
      if (w <= 640) return 22;
      if (w <= 1024) return 36;
      return 58;
    }

    function initParticles() {
      const count = getTargetCount(width);
      particles = new Array(count);
      for (let i = 0; i < count; i++) {
        const depth = 0.35 + (i % 3) * 0.32; // 0.35, 0.67, 0.99
        const isRose = i % 3 === 0;
        particles[i] = {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.38 * depth,
          vy: (Math.random() - 0.5) * 0.38 * depth,
          radius: (1.1 + Math.random() * 1.6) * (0.7 + depth * 0.4),
          depth,
          baseAlpha: 0.28 + Math.random() * 0.36,
          revealAt: i < count * 0.4 ? 0 : ((i - count * 0.4) / (count * 0.6)) * 0.35,
          color: isRose ? "212, 165, 165" : "143, 168, 214"
        };
      }
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!particles.length || Math.abs(particles.length - getTargetCount(width)) > 6) {
        initParticles();
      }
    }

    resize();

    const onScroll = () => {
      targetScrollY = window.scrollY || document.documentElement.scrollTop || 0;
    };
    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onMouseLeave = () => {
      mouse.active = false;
    };
    const onVisibility = () => {
      paused = document.hidden;
      if (!paused && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    function getFormationTarget(idx, total, progress) {
      const cx = width * 0.5;
      const cy = height * 0.5;
      // Zone 1 (0.14 - 0.32): Soft orbital ring around Skills / Terminal
      if (progress >= 0.14 && progress <= 0.32) {
        const angle = (idx / total) * Math.PI * 2 + progress * 4.5;
        const r = Math.min(width, height) * (0.24 + (idx % 2) * 0.08);
        return { x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r, pull: 0.01 };
      }
      // Zone 2 (0.45 - 0.65): Flowing sine-wave constellation across Projects
      if (progress >= 0.45 && progress <= 0.65) {
        const gx = ((idx + 0.5) / total) * width;
        const gy = cy + Math.sin((idx / total) * Math.PI * 3 + progress * 10) * (height * 0.22);
        return { x: gx, y: gy, pull: 0.01 };
      }
      // Zone 3 (0.76 - 0.94): Diamond lattice near Research / Contact
      if (progress >= 0.76 && progress <= 0.94) {
        const cols = Math.max(4, Math.round(Math.sqrt(total)));
        const row = Math.floor(idx / cols);
        const col = idx % cols;
        const spacingX = width / (cols + 1);
        const spacingY = height / (Math.ceil(total / cols) + 1);
        return {
          x: (col + 1) * spacingX + (row % 2 ? spacingX * 0.3 : 0),
          y: (row + 1) * spacingY,
          pull: 0.009
        };
      }
      return null;
    }

    function tick() {
      if (paused) {
        rafId = null;
        return;
      }

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - height);
      currentScrollY += (targetScrollY - currentScrollY) * 0.12;
      const scrollVelocity = targetScrollY - currentScrollY;
      const progress = Math.min(1, Math.max(0, currentScrollY / maxScroll));
      const driftY = Math.max(-14, Math.min(14, scrollVelocity * 0.08));

      ctx.clearRect(0, 0, width, height);

      const maxDist = width <= 640 ? 95 : 130;
      const maxDistSq = maxDist * maxDist;
      const len = particles.length;

      for (let i = 0; i < len; i++) {
        const p = particles[i];

        // Gradual emergence as user scrolls down
        const emerge = p.revealAt === 0 ? 1 : Math.min(1, Math.max(0, (progress - p.revealAt) / 0.12));
        if (emerge <= 0.02) continue;

        p.x += p.vx;
        p.y += p.vy - driftY * p.depth;

        const target = getFormationTarget(i, len, progress);
        if (target) {
          p.x += (target.x - p.x) * target.pull;
          p.y += (target.y - p.y) * target.pull;
        }

        if (mouse.active) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mDistSq = mdx * mdx + mdy * mdy;
          if (mDistSq < 12100 && mDistSq > 0.1) {
            const mDist = Math.sqrt(mDistSq);
            const push = (110 - mDist) / 110;
            p.x += (mdx / mDist) * push * 1.8;
            p.y += (mdy / mDist) * push * 1.8;
          }
        }

        if (p.x < -10) p.x = width + 10;
        else if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        else if (p.y > height + 10) p.y = -10;

        // Constellation lines with fast bounding-box pruning
        for (let j = i + 1; j < len; j++) {
          const p2 = particles[j];
          const emerge2 = p2.revealAt === 0 ? 1 : Math.min(1, Math.max(0, (progress - p2.revealAt) / 0.12));
          if (emerge2 <= 0.02) continue;
          const dx = p.x - p2.x;
          if (dx > maxDist || dx < -maxDist) continue;
          const dy = p.y - p2.y;
          if (dy > maxDist || dy < -maxDist) continue;
          const dSq = dx * dx + dy * dy;
          if (dSq < maxDistSq) {
            const dist = Math.sqrt(dSq);
            const lineAlpha = (1 - dist / maxDist) * 0.24 * Math.min(emerge, emerge2);
            ctx.strokeStyle = `rgba(${p.color}, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(${p.color}, ${(p.baseAlpha * emerge).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      paused = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="bg-particles-canvas" aria-hidden="true" />;
}
