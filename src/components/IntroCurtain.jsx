import { useEffect, useRef, useState } from "react";

// Extrusion layers behind the front face to create genuine 3D letter thickness
const DEPTH_LAYERS = Array.from({ length: 10 }, (_, i) => i + 1);

function ExtrudedText({ text, className = "" }) {
  return (
    <span className={`td-extrude ${className}`} aria-label={text}>
      {DEPTH_LAYERS.map((z) => (
        <span
          key={z}
          className="td-layer"
          aria-hidden="true"
          style={{
            transform: `translateZ(${-z * 2.1}px)`,
            opacity: (1 - z * 0.065).toFixed(2)
          }}
        >
          {text}
        </span>
      ))}
      <span className="td-face">{text}</span>
      <span className="td-sheen" aria-hidden="true">
        {text}
      </span>
    </span>
  );
}

export default function IntroCurtain() {
  const [phase, setPhase] = useState("enter"); // "enter" | "hold" | "exit"
  const [done, setDone] = useState(false);

  const stageRef = useRef(null);
  const closingRef = useRef(false);
  const triggerExitRef = useRef(null);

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
      setPhase("exit");
      setTimeout(finish, reduceMotion ? 300 : 950);
    };
    triggerExitRef.current = triggerExit;

    if (reduceMotion) {
      setPhase("hold");
      const t = setTimeout(triggerExit, 950);
      return () => {
        clearTimeout(t);
        document.body.style.overflow = prevOverflow;
      };
    }

    const holdTimer = setTimeout(() => setPhase("hold"), 1250);
    const autoTimer = setTimeout(triggerExit, 3450);

    // Subtle real-time 3D camera parallax on desktop mouse move (GPU only, zero React re-renders)
    let rafId = null;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let tracking = false;

    const animateTilt = () => {
      if (!stageRef.current || closingRef.current) return;
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      stageRef.current.style.setProperty("--tilt-x", `${curY.toFixed(2)}deg`);
      stageRef.current.style.setProperty("--tilt-y", `${curX.toFixed(2)}deg`);
      if (Math.abs(targetX - curX) > 0.02 || Math.abs(targetY - curY) > 0.02) {
        rafId = requestAnimationFrame(animateTilt);
      } else {
        tracking = false;
      }
    };

    const onMove = (e) => {
      if (window.innerWidth <= 900 || closingRef.current) return;
      targetX = ((e.clientX / window.innerWidth) - 0.5) * 14; // yaw
      targetY = ((e.clientY / window.innerHeight) - 0.5) * -10; // pitch
      if (!tracking) {
        tracking = true;
        rafId = requestAnimationFrame(animateTilt);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(autoTimer);
      window.removeEventListener("mousemove", onMove);
      if (rafId) cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (done) return null;

  return (
    <div
      id="intro3D"
      className={`td-overlay td-phase-${phase}`}
      onClick={() => triggerExitRef.current?.()}
      role="dialog"
      aria-label="Welcome to Tahsein's Portfolio"
    >
      {/* Volumetric studio background */}
      <div className="td-backdrop" aria-hidden="true">
        <div className="td-light td-light-main" />
        <div className="td-light td-light-rim" />
        <div className="td-floor-grid" />
        <div className="td-vignette" />
      </div>

      {/* Real 3D Perspective Viewport */}
      <div className="td-viewport">
        <div ref={stageRef} className="td-stage">
          {/* 3D Orbiting Gimbal Rings passing behind and in front of the extruded text */}
          <div className="td-orbit td-orbit-a" aria-hidden="true" />
          <div className="td-orbit td-orbit-b" aria-hidden="true" />

          <div className="td-kicker">
            <span className="td-kicker-dot" />
            <span>Interactive Portfolio &middot; 2026</span>
          </div>

          <h1 className="td-headline">
            <span className="td-subline">Welcome to</span>
            <span className="td-mainline">
              <ExtrudedText text="Tahsein's" className="td-word-1" />
              <ExtrudedText text="Portfolio" className="td-word-2" />
            </span>
          </h1>

          <p className="td-role">Developer &middot; Data Analyst &middot; AI Builder</p>

          {/* Grounded 3D floor reflection shadow directly beneath floating letters */}
          <div className="td-floor-shadow" aria-hidden="true" />
        </div>
      </div>

      {/* Sleek bottom progress bar + Skip control */}
      <div className="td-bottom">
        <div className="td-progress" aria-hidden="true">
          <span className="td-progress-bar" />
        </div>
        <button
          type="button"
          className="td-skip"
          onClick={(e) => {
            e.stopPropagation();
            triggerExitRef.current?.();
          }}
        >
          Skip
        </button>
      </div>
    </div>
  );
}
