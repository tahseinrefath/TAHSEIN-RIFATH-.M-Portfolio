import { useEffect, useRef, useState } from "react";
import { SITE } from "../data/portfolioData";
import { createBoltSegments, drawBolt } from "../utils/thunderEngine";

export default function IntroCurtain() {
  const [typedUrl, setTypedUrl] = useState("");
  const [flash, setFlash] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [struck, setStruck] = useState(false);
  const [done, setDone] = useState(false);

  const canvasRef = useRef(null);
  const headingRef = useRef(null);
  const closingRef = useRef(false);
  const triggerCloseRef = useRef(null);

  useEffect(() => {
    let idx = 0;
    let timer;
    const step = () => {
      if (idx <= SITE.urlText.length) {
        setTypedUrl(SITE.urlText.slice(0, idx));
        idx++;
        timer = setTimeout(step, 55);
      }
    };
    const startTimer = setTimeout(step, 450);
    return () => {
      clearTimeout(startTimer);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      const t = setTimeout(() => setDone(true), 600);
      return () => clearTimeout(t);
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let iw = 0;
    let ih = 0;
    let bolts = [];
    let flashAlpha = 0;
    let running = true;
    let rafId;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      iw = window.innerWidth;
      ih = window.innerHeight;
      canvas.width = Math.floor(iw * dpr);
      canvas.height = Math.floor(ih * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const strikeText = (strong = false) => {
      const box = headingRef.current
        ? headingRef.current.getBoundingClientRect()
        : { left: iw * 0.25, top: ih * 0.35, width: iw * 0.5, height: ih * 0.25 };

      const targetX = box.left + box.width * (0.15 + Math.random() * 0.7);
      const targetY = box.top + box.height * (0.2 + Math.random() * 0.6);
      const startX = targetX + (Math.random() - 0.5) * 180;

      bolts.push({
        segments: createBoltSegments(startX, -10, targetX, targetY, strong ? 110 : 75),
        alpha: strong ? 1.0 : 0.88,
        width: strong ? 3.0 : 2.1
      });

      const arcEndX = box.left + box.width * (0.1 + Math.random() * 0.8);
      const arcEndY = box.top + box.height * (0.15 + Math.random() * 0.7);
      bolts.push({
        segments: createBoltSegments(targetX, targetY, arcEndX, arcEndY, 48),
        alpha: strong ? 1.0 : 0.82,
        width: strong ? 2.2 : 1.6
      });

      if (strong) {
        bolts.push({
          segments: createBoltSegments(arcEndX, arcEndY, arcEndX + (Math.random() - 0.5) * 160, ih + 10, 95),
          alpha: 0.95,
          width: 2.6
        });
      }

      setStruck(true);
      setTimeout(() => setStruck(false), 220);
      flashAlpha = strong ? 0.32 : 0.14;
    };

    const t1 = setTimeout(() => strikeText(false), 300);
    const t2 = setTimeout(() => strikeText(false), 1150);

    const triggerClose = () => {
      if (closingRef.current) return;
      closingRef.current = true;
      strikeText(true);
      setFlash(true);
      setTimeout(() => setExiting(true), 240);
      setTimeout(() => {
        running = false;
        setDone(true);
      }, 1150);
    };
    triggerCloseRef.current = triggerClose;

    const autoTimer = setTimeout(triggerClose, 2250);

    const render = () => {
      if (!running) return;
      ctx.clearRect(0, 0, iw, ih);
      if (flashAlpha > 0.004) {
        ctx.fillStyle = `rgba(143, 168, 214, ${flashAlpha.toFixed(3)})`;
        ctx.fillRect(0, 0, iw, ih);
        flashAlpha *= 0.85;
      }
      bolts = bolts.filter((b) => b.alpha > 0.02);
      for (const b of bolts) {
        drawBolt(ctx, b.segments, b.alpha, b.width);
        b.alpha *= 0.87;
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(autoTimer);
      window.removeEventListener("resize", resize);
    };
  }, []);

  if (done) return null;

  return (
    <div
      id="intro"
      className={`${flash ? "intro-lightning-flash" : ""} ${exiting ? "intro-exit" : ""}`}
      onClick={() => triggerCloseRef.current?.()}
    >
      <div className="intro-bg" aria-hidden="true" />
      <div className="intro-content">
        <div className="intro-pill">
          <span className="dot" /> TAHSEIN REFATH M &middot; PORTFOLIO
        </div>
        <div className="intro-icons">
          <span>&#9889;</span>
          <span>&lt;/&gt;</span>
          <span>AI</span>
        </div>
        <h1 ref={headingRef} className={struck ? "text-struck" : ""}>
          Welcome to my<br /><b>Portfolio Website</b>
        </h1>
        <p>Learning by building, one project at a time.</p>
        <div className="intro-url">{typedUrl}</div>
        <div className="intro-line" />
      </div>
      <canvas ref={canvasRef} id="introThunderCanvas" className="intro-thunder-canvas" aria-hidden="true" />
      <span className="intro-skip">Click anywhere to strike &amp; enter</span>
    </div>
  );
}
