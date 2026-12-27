import { useEffect, useMemo, useRef, useState } from "react";

const LINE_ONE = "Welcome to";
const LINE_TWO = "Tahseen's Portfolio";

// Precompute delicate floating dust motes (pure CSS GPU transforms, zero canvas lag)
const MOTES = [
  { left: "12%", top: "24%", size: 3, delay: "0s", dur: "7.5s", color: "teal" },
  { left: "24%", top: "68%", size: 2, delay: "0.8s", dur: "8.2s", color: "coral" },
  { left: "34%", top: "18%", size: 2.5, delay: "1.4s", dur: "6.8s", color: "light" },
  { left: "48%", top: "82%", size: 3, delay: "0.3s", dur: "9s", color: "teal" },
  { left: "62%", top: "22%", size: 2, delay: "1.1s", dur: "7.2s", color: "coral" },
  { left: "74%", top: "72%", size: 3, delay: "0.5s", dur: "8.6s", color: "light" },
  { left: "86%", top: "30%", size: 2.5, delay: "1.6s", dur: "7.8s", color: "teal" },
  { left: "90%", top: "64%", size: 2, delay: "0.2s", dur: "6.9s", color: "coral" },
  { left: "18%", top: "48%", size: 2, delay: "1.9s", dur: "8.4s", color: "light" },
  { left: "78%", top: "46%", size: 2.5, delay: "0.9s", dur: "7.4s", color: "teal" }
];

function renderLetters(text, startIndex, stepMs, className = "") {
  return Array.from(text).map((char, i) => {
    const isSpace = char === " ";
    const delay = `${280 + (startIndex + i) * stepMs}ms`;
    return (
      <span
        key={`${className}-${i}`}
        className={`ci-char-wrap ${isSpace ? "ci-space" : ""}`}
        aria-hidden="true"
      >
        <span
          className={`ci-char ${className}`}
          style={{ animationDelay: delay }}
        >
          {isSpace ? "\u00A0" : char}
        </span>
      </span>
    );
  });
}

export default function IntroCurtain() {
  const [exiting, setExiting] = useState(false);
  const [sheen, setSheen] = useState(false);
  const [done, setDone] = useState(false);
  const closingRef = useRef(false);
  const triggerCloseRef = useRef(null);

  const lineOneLetters = useMemo(() => renderLetters(LINE_ONE, 0, 44, "ci-char-soft"), []);
  const lineTwoLetters = useMemo(
    () => renderLetters(LINE_TWO, LINE_ONE.length + 2, 46, "ci-char-accent"),
    []
  );

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const finish = () => {
      document.body.style.overflow = prevOverflow;
      setDone(true);
    };

    const triggerClose = () => {
      if (closingRef.current) return;
      closingRef.current = true;
      setExiting(true);
      setTimeout(finish, reduceMotion ? 320 : 880);
    };
    triggerCloseRef.current = triggerClose;

    if (reduceMotion) {
      const t = setTimeout(triggerClose, 900);
      return () => {
        clearTimeout(t);
        document.body.style.overflow = prevOverflow;
      };
    }

    // Total reveal duration: 280 + (10 + 2 + 19) * 46 + 650 ≈ 2350ms
    const sheenTimer = setTimeout(() => setSheen(true), 1950);
    const autoTimer = setTimeout(triggerClose, 3150);

    return () => {
      clearTimeout(sheenTimer);
      clearTimeout(autoTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (done) return null;

  return (
    <div
      id="cinemaIntro"
      className={`ci-overlay ${exiting ? "ci-exit" : ""}`}
      onClick={() => triggerCloseRef.current?.()}
      role="dialog"
      aria-label="Welcome to Tahseen's Portfolio"
    >
      {/* Ambient cinematic backdrop (GPU gradients, zero thunder) */}
      <div className="ci-backdrop" aria-hidden="true">
        <div className="ci-orb ci-orb-teal" />
        <div className="ci-orb ci-orb-coral" />
        <div className="ci-grid" />
        <div className="ci-vignette" />
        {MOTES.map((m, i) => (
          <span
            key={i}
            className={`ci-mote ci-mote-${m.color}`}
            style={{
              left: m.left,
              top: m.top,
              width: `${m.size}px`,
              height: `${m.size}px`,
              animationDelay: m.delay,
              animationDuration: m.dur
            }}
          />
        ))}
      </div>

      {/* Subtle corner film registration marks */}
      <span className="ci-corner ci-tl" aria-hidden="true" />
      <span className="ci-corner ci-tr" aria-hidden="true" />
      <span className="ci-corner ci-bl" aria-hidden="true" />
      <span className="ci-corner ci-br" aria-hidden="true" />

      <div className="ci-stage">
        <div className="ci-kicker">
          <span className="ci-dot" />
          <span>TAHSEIN REFATH M &middot; PORTFOLIO</span>
        </div>

        <div className="ci-rule ci-rule-top" aria-hidden="true" />

        <h1
          className={`ci-title ${sheen ? "ci-sheen" : ""}`}
          aria-label="Welcome to Tahseen's Portfolio"
        >
          <span className="ci-line ci-line-1">{lineOneLetters}</span>
          <span className="ci-line ci-line-2">{lineTwoLetters}</span>
        </h1>

        <div className="ci-rule ci-rule-bottom" aria-hidden="true" />

        <p className="ci-subtitle">
          Developer &middot; Data Analyst &middot; AI Builder
        </p>

        <div className="ci-progress-track" aria-hidden="true">
          <div className="ci-progress-fill" />
        </div>
      </div>

      <button
        type="button"
        className="ci-skip"
        onClick={(e) => {
          e.stopPropagation();
          triggerCloseRef.current?.();
        }}
      >
        Click anywhere to enter
      </button>
    </div>
  );
}
