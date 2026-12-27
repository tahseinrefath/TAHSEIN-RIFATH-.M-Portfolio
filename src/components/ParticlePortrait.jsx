import { useCallback, useEffect, useRef, useState } from "react";
import { SITE } from "../data/portfolioData";

export default function ParticlePortrait({ resumeHref, onCopyEmail }) {
  const canvasRef = useRef(null);
  const triggerMorphRef = useRef(null);
  const [settled, setSettled] = useState(false);
  const [showSnapshot, setShowSnapshot] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setSettled(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });

    const W = 250;
    const H = 300;
    canvas.width = W;
    canvas.height = H;

    const gap = window.innerWidth <= 640 ? 6 : 5;
    let particles = [];
    let rafId = null;
    let isHovering = false;
    const mouse = { x: -999, y: -999, radius: 52 };

    const img = new Image();
    img.src = "images/myphoto.jpg";

    const scatterParticles = () => {
      setSettled(false);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const angle = Math.random() * Math.PI * 2;
        const dist = 45 + Math.random() * 140;
        p.x = W / 2 + Math.cos(angle) * dist;
        p.y = H / 2 + Math.sin(angle) * dist;
        p.vx = (Math.random() - 0.5) * 4;
        p.vy = (Math.random() - 0.5) * 4;
      }
      if (!rafId) rafId = requestAnimationFrame(animate);
    };
    triggerMorphRef.current = scatterParticles;

    function animate() {
      ctx.clearRect(0, 0, W, H);
      let maxMotion = 0;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (isHovering && mouse.x > -100) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < mouse.radius * mouse.radius && dSq > 0.1) {
            const d = Math.sqrt(dSq);
            const force = (mouse.radius - d) / mouse.radius;
            p.vx -= (dx / d) * force * 6.5;
            p.vy -= (dy / d) * force * 6.5;
          }
        }

        const dxHome = p.bx - p.x;
        const dyHome = p.by - p.y;
        p.vx = (p.vx + dxHome * 0.11) * 0.82;
        p.vy = (p.vy + dyHome * 0.11) * 0.82;
        p.x += p.vx;
        p.y += p.vy;

        const motion = Math.abs(dxHome) + Math.abs(dyHome) + Math.abs(p.vx) + Math.abs(p.vy);
        if (motion > maxMotion) maxMotion = motion;

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      if (!isHovering && maxMotion < 0.45) {
        setSettled(true);
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(animate);
    }

    img.onload = () => {
      // Draw cover-fitted portrait centered with top alignment
      const scale = Math.max(W / img.width, H / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = (W - dw) / 2;
      const dy = 0;
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(img, dx, dy, dw, dh);
      const data = ctx.getImageData(0, 0, W, H).data;
      ctx.clearRect(0, 0, W, H);

      particles = [];
      for (let y = 0; y < H; y += gap) {
        for (let x = 0; x < W; x += gap) {
          const idx = (y * W + x) * 4;
          const a = data[idx + 3];
          if (a < 128) continue;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          // Skip near-pure-white studio backdrop edges to create an organic silhouette reveal
          if (r > 240 && g > 240 && b > 240) continue;
          particles.push({
            bx: x,
            by: y,
            x: W / 2 + (Math.random() - 0.5) * 240,
            y: H / 2 + (Math.random() - 0.5) * 260,
            vx: 0,
            vy: 0,
            size: Math.max(2, gap - 1),
            color: `rgb(${r},${g},${b})`
          });
        }
      }

      // Delay initial morph slightly so it happens right as the welcome curtain lifts
      setTimeout(() => {
        if (particles.length && !rafId) {
          rafId = requestAnimationFrame(animate);
        }
      }, 2400);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * W;
      mouse.y = ((e.clientY - rect.top) / rect.height) * H;
      if (!isHovering) {
        isHovering = true;
        setSettled(false);
        if (!rafId && particles.length) rafId = requestAnimationFrame(animate);
      }
    };
    const onLeave = () => {
      isHovering = false;
      mouse.x = -999;
      mouse.y = -999;
    };

    canvas.addEventListener("mousemove", onMove, { passive: true });
    canvas.addEventListener("mouseleave", onLeave, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const handleReplay = useCallback(() => {
    setShowSnapshot(false);
    triggerMorphRef.current?.();
  }, []);

  return (
    <div className="holo-portrait-wrap">
      <div className="holo-portrait-card">
        <span className="holo-corner tl" aria-hidden="true" />
        <span className="holo-corner tr" aria-hidden="true" />
        <span className="holo-corner bl" aria-hidden="true" />
        <span className="holo-corner br" aria-hidden="true" />

        <div className="holo-stage">
          <img
            src="images/myphoto.jpg"
            alt="Tahsein Rifath M"
            className={`holo-photo ${settled && !showSnapshot ? "is-visible" : ""}`}
          />
          <canvas
            ref={canvasRef}
            className={`holo-canvas ${settled || showSnapshot ? "is-settled" : ""}`}
            aria-label="Interactive particle portrait of Tahsein Rifath M"
          />

          {showSnapshot && (
            <div className="holo-snapshot">
              <span className="studio-back-tag">Recruiter Snapshot</span>
              <h4>{SITE.name}</h4>
              <ul className="studio-back-list">
                <li><b>Degree:</b> B.Sc. CS with Data Science (7.1 CGPA)</li>
                <li><b>Award:</b> 1st Place &middot; Celestra &apos;26 Expo</li>
                <li><b>Research:</b> 2 Co-authored ML Papers</li>
                <li><b>Status:</b> Immediate Joiner &middot; Bengaluru / Remote</li>
              </ul>
              <div className="studio-back-actions">
                <button type="button" className="sp-btn" onClick={onCopyEmail}>Copy Email</button>
                <a href={resumeHref} download={SITE.resumeDownloadName} className="sp-btn sp-accent">Download CV</a>
              </div>
            </div>
          )}
        </div>

        <div className="holo-footer">
          <div>
            <strong className="studio-name">{SITE.name}</strong>
            <span className="studio-role">Developer &middot; Data Analyst</span>
          </div>
          <div className="holo-btns">
            <button
              type="button"
              className="holo-mini-btn"
              title="Replay particle reconstruction"
              onClick={handleReplay}
            >
              &#8635; Morph
            </button>
            <button
              type="button"
              className={`holo-mini-btn ${showSnapshot ? "active" : ""}`}
              onClick={() => setShowSnapshot((s) => !s)}
            >
              {showSnapshot ? "Photo" : "Bio"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
