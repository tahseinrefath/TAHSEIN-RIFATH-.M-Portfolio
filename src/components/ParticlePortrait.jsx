import { useCallback, useEffect, useRef, useState } from "react";
import { SITE } from "../data/portfolioData";

export default function ParticlePortrait({ resumeHref, onCopyEmail }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const triggerMorphRef = useRef(null);

  const [cutoutSrc, setCutoutSrc] = useState("images/myphoto.jpg");
  const [settled, setSettled] = useState(false);
  const [showBio, setShowBio] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });

    const W = 300;
    const H = 360;
    canvas.width = W;
    canvas.height = H;

    const gap = window.innerWidth <= 640 ? 6 : 5;
    let particles = [];
    let rafId = null;
    let isHovering = false;
    const mouse = { x: -999, y: -999, radius: 56 };

    const img = new Image();
    img.src = "images/myphoto.jpg";

    const scatterParticles = () => {
      setSettled(false);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const angle = Math.random() * Math.PI * 2;
        const dist = 90 + Math.random() * 140;
        p.x = W / 2 + Math.cos(angle) * dist;
        p.y = H / 2 + Math.sin(angle) * dist;
        p.vx = (Math.random() - 0.5) * 5;
        p.vy = (Math.random() - 0.5) * 5;
      }
      if (!rafId && !reduceMotion) rafId = requestAnimationFrame(animate);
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
            p.vx -= (dx / d) * force * 7.0;
            p.vy -= (dy / d) * force * 7.0;
          }
        }

        const dxHome = p.bx - p.x;
        const dyHome = p.by - p.y;
        p.vx = (p.vx + dxHome * 0.105) * 0.82;
        p.vy = (p.vy + dyHome * 0.105) * 0.82;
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
      // 1. Render portrait onto canvas and softly key out the white studio backdrop
      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const octx = off.getContext("2d", { willReadFrequently: true });

      const scale = Math.max(W / img.width, H / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = (W - dw) / 2;
      octx.drawImage(img, dx, 0, dw, dh);

      const imgData = octx.getImageData(0, 0, W, H);
      const data = imgData.data;

      for (let y = 0; y < H; y++) {
        // Smooth bottom fade so the suit blends cleanly into the dark 3D stage
        const bottomFade = y > H * 0.82 ? 1 - (y - H * 0.82) / (H * 0.18) : 1;
        for (let x = 0; x < W; x++) {
          const idx = (y * W + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const lum = (r + g + b) / 3;
          const sat = Math.max(r, g, b) - Math.min(r, g, b);

          // Softly remove near-white studio background while preserving face & suit
          if (lum > 228 && sat < 24) {
            const fade = Math.max(0, Math.min(1, (246 - lum) / 18));
            data[idx + 3] = Math.round(data[idx + 3] * fade * bottomFade);
          } else {
            data[idx + 3] = Math.round(data[idx + 3] * bottomFade);
          }
        }
      }

      octx.putImageData(imgData, 0, 0);
      setCutoutSrc(off.toDataURL("image/png"));

      if (reduceMotion) {
        setSettled(true);
        return;
      }

      // 2. Build reconstruction particles from non-transparent cutout pixels
      particles = [];
      for (let y = 0; y < H; y += gap) {
        for (let x = 0; x < W; x += gap) {
          const idx = (y * W + x) * 4;
          const a = data[idx + 3];
          if (a < 90) continue;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const angle = Math.random() * Math.PI * 2;
          const dist = 100 + Math.random() * 140;
          particles.push({
            bx: x,
            by: y,
            x: W / 2 + Math.cos(angle) * dist,
            y: H / 2 + Math.sin(angle) * dist,
            vx: 0,
            vy: 0,
            size: Math.max(2, gap - 1),
            color: `rgba(${r},${g},${b},${(a / 255).toFixed(2)})`
          });
        }
      }

      setTimeout(() => {
        if (particles.length && !rafId) rafId = requestAnimationFrame(animate);
      }, 2200);
    };

    const onMove = (e) => {
      if (reduceMotion) return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * W;
      mouse.y = ((e.clientY - rect.top) / rect.height) * H;
      if (!isHovering) {
        isHovering = true;
        setSettled(false);
        if (!rafId && particles.length) rafId = requestAnimationFrame(animate);
      }

      // 3D stage tilt
      if (stageRef.current) {
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        stageRef.current.style.transform = `perspective(950px) rotateX(${(-py * 12).toFixed(2)}deg) rotateY(${(px * 12).toFixed(2)}deg)`;
      }
    };

    const onLeave = () => {
      isHovering = false;
      mouse.x = -999;
      mouse.y = -999;
      if (stageRef.current) stageRef.current.style.transform = "";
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
    setShowBio(false);
    triggerMorphRef.current?.();
  }, []);

  return (
    <div className="holo-free-wrap">
      <div ref={stageRef} className="holo-free-stage">
        {/* 3D Orbital Rings & Aura behind cutout */}
        <div className="holo-aura" aria-hidden="true" />
        <div className="holo-orbit orbit-1" aria-hidden="true" />
        <div className="holo-orbit orbit-2" aria-hidden="true" />

        {/* Floating Depth Chips */}
        <span className="holo-float-chip c1" aria-hidden="true">Python &middot; Flask</span>
        <span className="holo-float-chip c2" aria-hidden="true">Data Analytics</span>
        <span className="holo-float-chip c3" aria-hidden="true">1st &middot; Celestra &apos;26</span>

        {/* Cutout Portrait + Particle Reconstruction Canvas */}
        <div className="holo-cutout-box">
          <img
            src={cutoutSrc}
            alt="Tahsein Rifath M"
            className={`holo-cutout-img ${settled && !showBio ? "is-visible" : ""}`}
          />
          <canvas
            ref={canvasRef}
            className={`holo-cutout-canvas ${settled || showBio ? "is-settled" : ""}`}
            aria-label="Interactive particle portrait of Tahsein Rifath M"
          />

          {showBio && (
            <div className="holo-bio-overlay">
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
      </div>

      {/* Minimal Floating Nameplate & Controls */}
      <div className="holo-nameplate">
        <div>
          <strong className="studio-name">{SITE.name}</strong>
          <span className="studio-role">Developer &middot; Data Analyst</span>
        </div>
        <div className="holo-btns">
          <button type="button" className="holo-mini-btn" onClick={handleReplay} title="Replay particle reconstruction">
            &#8635; Morph
          </button>
          <button type="button" className={`holo-mini-btn ${showBio ? "active" : ""}`} onClick={() => setShowBio((b) => !b)}>
            {showBio ? "Portrait" : "Snapshot"}
          </button>
        </div>
      </div>
    </div>
  );
}
