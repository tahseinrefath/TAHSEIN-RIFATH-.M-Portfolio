import { useEffect, useRef } from "react";

export default function HeroPortrait() {
  const wrapRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = wrapRef.current;
    if (!el) return;

    let rafId = null;
    let tx = 0;
    let ty = 0;

    const onMove = (e) => {
      if (window.innerWidth <= 900) return;
      tx = ((e.clientX / window.innerWidth) - 0.5) * -12;
      ty = ((e.clientY / window.innerHeight) - 0.5) * -8;
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
          rafId = null;
        });
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={wrapRef} className="hero-bg-portrait">
      <div className="hero-portrait-aura" aria-hidden="true" />
      <div className="hero-portrait-shell">
        <img
          src="images/myphoto-cutout.png"
          alt="Tahsein Rifath M"
          className="hero-portrait-img"
        />
      </div>
    </div>
  );
}
