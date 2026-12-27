import { useEffect, useRef, useState } from "react";
import { levelWord, SKILL_CATEGORIES } from "../data/portfolioData";

function SkillCard({ category }) {
  const cardRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [counts, setCounts] = useState(() => category.skills.map(() => 0));

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduceMotion) {
      setInView(true);
      setCounts(category.skills.map((s) => s.level));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        setInView(true);
        observer.unobserve(el);

        const duration = 1150;
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setCounts(category.skills.map((s) => Math.round(s.level * eased)));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.14 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [category]);

  return (
    <div ref={cardRef} className={`prof-card reveal ${inView ? "in-view" : ""}`}>
      <h4>{category.title}</h4>
      {category.skills.map((skill, idx) => (
        <div key={skill.name} className="prof-row" style={{ "--lvl": `${skill.level}%` }}>
          <div className="prof-top">
            <div className="prof-name">
              <strong>{skill.name}</strong>
              <small className="prof-level">{levelWord(skill.level)}</small>
            </div>
            <span className="prof-pct">{counts[idx]}%</span>
          </div>
          <div className="prof-track">
            <i className="prof-fill" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <p className="eyebrow">— Skills —</p>
      <h2 className="showcase-title">Technical Skills</h2>
      <p className="section-lead">
        Proficiency across full-stack development, Data Analytics, visualization, and modern engineering tools.
      </p>

      <div className="prof-grid">
        {SKILL_CATEGORIES.map((cat) => (
          <SkillCard key={cat.title} category={cat} />
        ))}
      </div>
    </section>
  );
}
