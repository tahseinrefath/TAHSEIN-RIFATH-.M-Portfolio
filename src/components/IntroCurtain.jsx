import { useEffect, useMemo, useRef, useState } from "react";

const LINE_1 = "WELCOME TO";
const LINE_2_A = "TAHSEIN'S";
const LINE_2_B = "PORTFOLIO";

// Build per-letter metadata with deterministic initial rotation, drop offset, and stagger delay
function buildLetters() {
  const letters = [];
  const seed = (idx) => {
    const x = Math.sin(idx * 12.9898 + 78.233) * 43758.5453;
    return x - Math.floor(x);
  };

  let order = 0;
  const pushText = (text, lineKey, accent = false) => {
    Array.from(text).forEach((char, i) => {
      if (char === " ") {
        letters.push({ id: `${lineKey}-sp-${i}`, char: " ", isSpace: true, lineKey });
        return;
      }
      const r = seed(order + 1);
      const r2 = seed(order + 19);
      const rot = (r - 0.5) * 32; // -16deg .. +16deg
      const driftX = (r2 - 0.5) * 28; // subtle horizontal drift in flight
      const delay = 0.18 + order * 0.056; // sequential one-after-another drop
      letters.push({
        id: `${lineKey}-${i}`,
        char,
        isSpace: false,
        lineKey,
        accent,
        rot,
        driftX,
        delay,
        order
      });
      order += 1;
    });
  };

  pushText(LINE_1, "l1", false);
  pushText(LINE_2_A, "l2a", true);
  pushText(LINE_2_B, "l2b", true);

  return { letters, totalCount: order };
}

export default function IntroCurtain() {
  const [assembled, setAssembled] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  const letterRefs = useRef([]);
  const shadowRefs = useRef([]);
  const closingRef = useRef(false);
  const triggerExitRef = useRef(null);

  const { letters, totalCount } = useMemo(() => buildLetters(), []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const finish = () => {
      document.body.style.overflow = prevOverflow;
      setDone(true);
    };

    const triggerExit = () => {
      if (closingRef.current) return;
      closingRef.current = true;
      setExiting(true);
      setTimeout(finish, reduceMotion ? 300 : 920);
    };
    triggerExitRef.current = triggerExit;

    if (reduceMotion) {
      // Immediately place all letters at rest
      letters.forEach((l) => {
        if (l.isSpace) return;
        const el = letterRefs.current[l.order];
        if (el) {
          el.style.opacity = "1";
          el.style.transform = "translate3d(0, 0, 0)";
        }
      });
      setAssembled(true);
      const t = setTimeout(triggerExit, 800);
      return () => {
        clearTimeout(t);
        document.body.style.overflow = prevOverflow;
      };
    }

    // Real gravity physics simulation (DOM transform only, zero React re-renders per frame)
    const startHeight = Math.min(Math.max(window.innerHeight * 0.72, 420), 760);
    const GRAVITY = 4200; // px/s^2
    const RESTITUTION = 0.22; // crisp weighted landing with subtle single micro-bounce

    const state = letters
      .filter((l) => !l.isSpace)
      .map((l) => ({
        ...l,
        y: -startHeight,
        vy: 0,
        rot: l.rot,
        x: l.driftX,
        scaleX: 1,
        scaleY: 1,
        bounces: 0,
        impactAge: -1,
        settled: false,
        started: false
      }));

    let rafId;
    let lastTime = performance.now();
    let elapsed = 0;
    let allSettledAt = null;
    let assembledFired = false;

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;
      elapsed += dt;

      let settledCount = 0;

      for (let i = 0; i < state.length; i++) {
        const s = state[i];
        const el = letterRefs.current[s.order];
        const sh = shadowRefs.current[s.order];
        if (!el) continue;

        if (elapsed < s.delay) {
          continue;
        }

        if (!s.started) {
          s.started = true;
          el.style.opacity = "1";
        }

        if (!s.settled) {
          // Gravity integration
          s.vy += GRAVITY * dt;
          s.y += s.vy * dt;

          // Smoothly align horizontal drift & rotation toward 0 during fall
          const progress = Math.min(1, Math.max(0, (s.y + startHeight) / startHeight));
          const alignFactor = Math.pow(0.06, dt * 3.2);
          s.x *= s.bounces === 0 ? Math.pow(0.18, dt * 2.2) : 0.7;
          s.rot *= alignFactor;

          // Landing impact on baseline (y = 0)
          if (s.y >= 0) {
            s.y = 0;
            if (Math.abs(s.vy) > 190 && s.bounces < 2) {
              s.vy = -s.vy * RESTITUTION;
              s.bounces += 1;
              s.impactAge = 0;
              // Crisp tactile squash on first impact
              if (s.bounces === 1) {
                s.scaleX = 1.09;
                s.scaleY = 0.9;
              } else {
                s.scaleX = 1.03;
                s.scaleY = 0.97;
              }
            } else {
              s.y = 0;
              s.vy = 0;
              s.x = 0;
              s.rot = 0;
              s.scaleX = 1;
              s.scaleY = 1;
              s.settled = true;
            }
          }

          // Recover squash & stretch smoothly
          s.scaleX += (1 - s.scaleX) * Math.min(1, dt * 18);
          s.scaleY += (1 - s.scaleY) * Math.min(1, dt * 18);

          el.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0) rotate(${s.rot.toFixed(2)}deg) scale(${s.scaleX.toFixed(3)}, ${s.scaleY.toFixed(3)})`;

          // Soft contact shadow intensifies smoothly as letter approaches baseline
          if (sh) {
            const shadowStrength = Math.pow(progress, 3.2);
            sh.style.opacity = (shadowStrength * 0.55).toFixed(3);
            sh.style.transform = `scaleX(${(0.35 + shadowStrength * 0.65).toFixed(3)})`;
          }
        } else {
          settledCount += 1;
          el.style.transform = "translate3d(0, 0, 0)";
          if (sh) {
            sh.style.opacity = "0.52";
            sh.style.transform = "scaleX(1)";
          }
        }
      }

      if (settledCount === totalCount) {
        if (!assembledFired) {
          assembledFired = true;
          allSettledAt = elapsed;
          setAssembled(true);
        }
        if (elapsed - allSettledAt > 0.95) {
          triggerExit();
          return;
        }
      }

      if (!closingRef.current) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, [letters, totalCount]);

  if (done) return null;

  const line1 = letters.filter((l) => l.lineKey === "l1");
  const line2A = letters.filter((l) => l.lineKey === "l2a");
  const line2B = letters.filter((l) => l.lineKey === "l2b");

  const renderSpan = (l) => {
    if (l.isSpace) {
      return <span key={l.id} className="gd-space" aria-hidden="true" />;
    }
    return (
      <span key={l.id} className="gd-slot" aria-hidden="true">
        <span
          ref={(el) => {
            letterRefs.current[l.order] = el;
          }}
          className={`gd-letter ${l.accent ? "gd-letter-accent" : "gd-letter-soft"}`}
        >
          {l.char}
        </span>
        <span
          ref={(el) => {
            shadowRefs.current[l.order] = el;
          }}
          className="gd-contact-shadow"
        />
      </span>
    );
  };

  return (
    <div
      id="gravityIntro"
      className={`gd-overlay ${assembled ? "gd-assembled" : ""} ${exiting ? "gd-exit" : ""}`}
      onClick={() => triggerExitRef.current?.()}
      role="dialog"
      aria-label="Welcome to Tahsein's Portfolio"
    >
      {/* Dual split shutter panels for impressive exit */}
      <div className="gd-shutter gd-shutter-top" aria-hidden="true" />
      <div className="gd-shutter gd-shutter-bottom" aria-hidden="true" />

      {/* Minimal overhead studio key light */}
      <div className="gd-spotlight" aria-hidden="true" />

      <div className="gd-stage">
        <h1 className="gd-title" aria-label="Welcome to Tahsein's Portfolio">
          <span className="gd-row gd-row-1">{line1.map(renderSpan)}</span>
          <span className="gd-row gd-row-2">
            <span className="gd-word">{line2A.map(renderSpan)}</span>
            <span className="gd-word-gap" aria-hidden="true" />
            <span className="gd-word">{line2B.map(renderSpan)}</span>
          </span>
        </h1>

        <div className="gd-floor-line" aria-hidden="true" />
        <p className="gd-caption">Developer &middot; Data Analyst &middot; AI Builder</p>
      </div>

      <button
        type="button"
        className="gd-skip"
        onClick={(e) => {
          e.stopPropagation();
          triggerExitRef.current?.();
        }}
      >
        Skip
      </button>
    </div>
  );
}
