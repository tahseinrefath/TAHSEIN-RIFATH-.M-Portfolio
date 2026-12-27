import { useState } from "react";
import { PROJECTS } from "../data/portfolioData";

const FILTERS = [
  { id: "all", label: "All", count: 3 },
  { id: "fullstack", label: "Full-Stack Web", count: 3 },
  { id: "ai-data", label: "AI & Data", count: 1 }
];

export default function Projects({ onOpenProject }) {
  const [filter, setFilter] = useState("all");

  const handleMediaMove = (e) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const media = e.currentTarget;
    const img = media.querySelector("img");
    if (!img) return;
    const rect = media.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * 14;
    const rotX = (0.5 - py) * 14;
    const shiftX = (0.5 - px) * 12;
    const shiftY = (0.5 - py) * 12;
    img.style.transform = `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(1.1) translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 18px)`;
  };

  const handleMediaLeave = (e) => {
    const img = e.currentTarget.querySelector("img");
    if (img) img.style.transform = "";
  };

  return (
    <section id="projects" className="projects">
      <p className="eyebrow">— Projects —</p>
      <h2 className="showcase-title">Featured Projects</h2>
      <p className="section-lead">
        Three full-stack web applications built with Python, Flask and data-driven backends &mdash; each solving a real everyday problem.
      </p>

      <div className="project-filters" role="tablist" aria-label="Filter projects by category">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`filter-btn ${filter === f.id ? "active" : ""}`}
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label} <span>{f.count}</span>
          </button>
        ))}
      </div>

      {PROJECTS.map((proj) => {
        const visible = filter === "all" || proj.categories.includes(filter);
        return (
          <article
            key={proj.id}
            className={`project-feature ${proj.flip ? "flip" : ""} ${visible ? "reveal in" : "is-hidden"}`}
          >
            <div className="project-visual">
              <div
                className="project-media"
                onMouseMove={handleMediaMove}
                onMouseLeave={handleMediaLeave}
              >
                <img src={proj.image} alt={proj.imageAlt} loading="lazy" />
                <span className="project-badge">{proj.badge}</span>
                <span className="proj-live-pill">
                  <i className="dot" /> {proj.liveLabel}
                </span>
              </div>
              <div className="project-stats">
                {proj.stats.map((st) => (
                  <div key={st.label}>
                    <strong>{st.value}</strong>
                    <span>{st.label}</span>
                  </div>
                ))}
              </div>
              <div className="pill-row">
                {proj.pills.map((p) => (
                  <span key={p} className="pill">{p}</span>
                ))}
              </div>
            </div>

            <div className="project-body">
              <p className="project-kicker">{proj.kicker}</p>
              <h3>{proj.title}</h3>
              <p className="project-summary">{proj.summary}</p>
              <ul className="project-points">
                {proj.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <div className="project-actions">
                <button
                  type="button"
                  className="btn-solid"
                  onClick={() => onOpenProject(proj.id)}
                >
                  View Full Details &#8594;
                </button>
                <a
                  href={proj.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline btn-sm"
                >
                  GitHub &#8599;
                </a>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
