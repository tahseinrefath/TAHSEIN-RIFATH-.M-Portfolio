import { useEffect, useRef, useState } from "react";
import { HERO_METRICS, HERO_PILLS, SITE } from "../data/portfolioData";
import { createBoltSegments, drawBolt } from "../utils/thunderEngine";

export default function Hero({ resumeHref, onOpenAbout, onCopyEmail }) {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const canvasRef = useRef(null);
  const [struck, setStruck] = useState(false);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const sectionEl = sectionRef.current;
    const titleEl = titleRef.current;
    const canvas = canvasRef.current;
    if (!titleEl || !canvas) return;
    const ctx = canvas.getContext("2d");

    let hw = 0;
    let hh = 0;
    let bolts = [];
    let nextStrike = performance.now() + 1800;
    let rafId = null;
    let isVisible = true;

    const resize = () => {
      const rect = titleEl.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      hw = Math.max(280, rect.width + 120);
      hh = Math.max(140, rect.height + 90);
      canvas.width = Math.floor(hw * dpr);
      canvas.height = Math.floor(hh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const render = (now) => {
      if (!isVisible) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, hw, hh);
      if (isVisible && now >= nextStrike) {
        const x1 = 40 + Math.random() * (hw - 80);
        const y1 = 15 + Math.random() * 30;
        const x2 = 40 + Math.random() * (hw - 80);
        const y2 = hh - 20 - Math.random() * 35;
        bolts.push({
          segments: createBoltSegments(x1, y1, x2, y2, 54),
          alpha: 0.92,
          width: 1.9
        });
        setStruck(true);
        setTimeout(() => setStruck(false), 180);
        nextStrike = now + 2600 + Math.random() * 3200;
      }
      bolts = bolts.filter((b) => b.alpha > 0.02);
      for (const b of bolts) {
        drawBolt(ctx, b.segments, b.alpha, b.width);
        b.alpha *= 0.86;
      }
      rafId = requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (rafId == null) {
        nextStrike = performance.now() + 1200;
        rafId = requestAnimationFrame(render);
      }
    };

    const stopLoop = () => {
      if (rafId != null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    let observer = null;
    if ("IntersectionObserver" in window && sectionEl) {
      observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(sectionEl);
    } else {
      startLoop();
    }

    return () => {
      stopLoop();
      observer?.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section id="home" ref={sectionRef} className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="marquee">
        <div className="marquee-track">
          <span>PYTHON DEVELOPER &nbsp;&#9670;&nbsp; DATA ANALYST &nbsp;&#9670;&nbsp; DATA VISUALIZATION &nbsp;&#9670;&nbsp; WEB DEVELOPER &nbsp;&#9670;&nbsp; POWER BI &amp; MS EXCEL &nbsp;&#9670;&nbsp; </span>
          <span>PYTHON DEVELOPER &nbsp;&#9670;&nbsp; DATA ANALYST &nbsp;&#9670;&nbsp; DATA VISUALIZATION &nbsp;&#9670;&nbsp; WEB DEVELOPER &nbsp;&#9670;&nbsp; POWER BI &amp; MS EXCEL &nbsp;&#9670;&nbsp; </span>
        </div>
      </div>

      <div className="hero-inner">
        <p className="badge"><span className="dot" /> Open to opportunities</p>

        <div className="hero-title-wrap">
          <canvas ref={canvasRef} id="heroThunderCanvas" className="hero-thunder-canvas" aria-hidden="true" />
          <h1 ref={titleRef} className={`hero-title ${struck ? "text-struck" : ""}`}>
            <span className="line line-1">Developer &amp;</span>
            <span className="line line-2">Data Analyst</span>
          </h1>
        </div>

        <p className="hero-desc">
          I build clean, functional web applications with Python, Flask and MySQL,
          and turn raw data into actionable insights through Data Analysis, Data
          Visualization, MS Excel, Power BI and Pandas. Fresh graduate in Computer
          Science with Data Science, ready for both development and analytics roles.
        </p>

        <div className="pill-row">
          {HERO_PILLS.map((pill) => (
            <span key={pill} className="pill">{pill}</span>
          ))}
        </div>

        <div className="hero-actions">
          <button id="aboutMeBtn" type="button" className="btn-solid" onClick={onOpenAbout}>
            About Me
          </button>
          <a href={resumeHref} download={SITE.resumeDownloadName} className="btn-outline js-resume-link">
            Download Resume
          </a>
        </div>

        <div className="hero-metrics">
          {HERO_METRICS.map((m) => (
            <div key={m.label}>
              <strong>{m.value}</strong>
              <span>{m.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="studio-card-wrap">
        <div
          className={`studio-card ${flipped ? "is-flipped" : ""}`}
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          aria-label="Flip profile card for quick recruiter summary"
          onClick={() => setFlipped((f) => !f)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          }}
        >
          <div className="studio-face studio-front">
            <div className="studio-ring" aria-hidden="true" />
            <div className="studio-photo-box">
              <img src="images/myphoto.jpg" alt="Tahsein Rifath M" />
            </div>
            <div className="studio-info">
              <span className="studio-pill"><i className="dot" /> Class of 2026</span>
              <strong className="studio-name">{SITE.name}</strong>
              <span className="studio-role">Developer &middot; Data Analyst</span>
              <span className="studio-hint">Click card to flip &#8635;</span>
            </div>
          </div>

          <div className="studio-face studio-back">
            <span className="studio-back-tag">Recruiter Snapshot</span>
            <h4>Quick Profile</h4>
            <ul className="studio-back-list">
              <li><b>Degree:</b> B.Sc. CS with Data Science (7.1 CGPA)</li>
              <li><b>Award:</b> 1st Place &middot; Celestra &apos;26 Expo</li>
              <li><b>Research:</b> 2 Co-authored ML Papers</li>
              <li><b>Status:</b> Immediate Joiner &middot; Bengaluru / Remote</li>
            </ul>
            <div className="studio-back-actions" onClick={(e) => e.stopPropagation()}>
              <button type="button" className="sp-btn" onClick={onCopyEmail}>Copy Email</button>
              <a href={resumeHref} download={SITE.resumeDownloadName} className="sp-btn sp-accent">Download CV</a>
            </div>
            <span className="studio-hint">Click card to flip back &#8635;</span>
          </div>
        </div>
      </div>
    </section>
  );
}
