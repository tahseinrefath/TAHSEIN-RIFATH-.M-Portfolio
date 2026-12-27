import { useEffect, useRef, useState } from "react";

export default function HeroPortrait() {
  const wrapRef = useRef(null);
  const [cutoutSrc, setCutoutSrc] = useState(null);

  useEffect(() => {
    const img = new Image();
    img.src = "images/myphoto.jpg";
    img.onload = () => {
      const W = 640;
      const H = Math.round((img.height / img.width) * W);
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, W, H);

      const imgData = ctx.getImageData(0, 0, W, H);
      const d = imgData.data;

      // Key out the bright white studio background with smooth edge feathering
      for (let y = 0; y < H; y++) {
        const bottomFade = y > H * 0.8 ? 1 - (y - H * 0.8) / (H * 0.2) : 1;
        for (let x = 0; x < W; x++) {
          const i = (y * W + x) * 4;
          const r = d[i];
          const g = d[i + 1];
          const b = d[i + 2];
          const lum = (r + g + b) / 3;
          const sat = Math.max(r, g, b) - Math.min(r, g, b);

          if (lum > 224 && sat < 26) {
            const alpha = Math.max(0, Math.min(1, (244 - lum) / 20));
            d[i + 3] = Math.round(d[i + 3] * alpha * bottomFade);
          } else {
            d[i + 3] = Math.round(d[i + 3] * bottomFade);
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);
      setCutoutSrc(canvas.toDataURL("image/png"));
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = wrapRef.current;
    if (!el) return;

    let rafId = null;
    let tx = 0;
    let ty = 0;

    const onMove = (e) => {
      if (window.innerWidth <= 900) return;
      tx = ((e.clientX / window.innerWidth) - 0.5) * -18;
      ty = ((e.clientY / window.innerHeight) - 0.5) * -12;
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

  if (!cutoutSrc) return null;

  return (
    <div ref={wrapRef} className="hero-bg-portrait" aria-hidden="true">
      <div className="hero-portrait-aura" />
      <img src={cutoutSrc} alt="" className="hero-portrait-img" />
    </div>
  );
}
