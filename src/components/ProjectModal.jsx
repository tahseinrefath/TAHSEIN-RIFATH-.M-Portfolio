import { useEffect, useRef, useState } from "react";
import { PROJECTS } from "../data/portfolioData";

export default function ProjectModal({ projectId, onClose }) {
  const project = PROJECTS.find((p) => p.id === projectId);
  const [activeTab, setActiveTab] = useState("overview");
  const cardRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    setActiveTab(project.tabs[0]?.id || "overview");
    if (cardRef.current) cardRef.current.scrollTop = 0;
    document.body.classList.add("modal-open");
    closeBtnRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("modal-open");
      document.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;
  const currentTab = project.tabs.find((t) => t.id === activeTab) || project.tabs[0];

  return (
    <div
      id="projectModal"
      className="proj-modal open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pmTitle"
      aria-hidden="false"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div ref={cardRef} className="proj-modal-card">
        <div className="pm-top">
          <div>
            <p className="pm-kicker">{project.kicker}</p>
            <h3 id="pmTitle">{project.title}</h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="pm-close"
            aria-label="Close project details"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <div className="pm-tabs" role="tablist" aria-label="Project detail sections">
          {project.tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={tab.id === currentTab.id}
              className={`pm-tab ${tab.id === currentTab.id ? "active" : ""}`}
              onClick={() => {
                setActiveTab(tab.id);
                if (cardRef.current) cardRef.current.scrollTop = 0;
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="pm-body">
          {currentTab.sections.map((sec) => (
            <section key={sec.heading} className="pm-section">
              <h4>{sec.heading}</h4>
              {sec.type === "paragraph" && <p>{sec.text}</p>}
              {sec.type === "list" && (
                <ul className="pm-list">
                  {sec.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
              {sec.type === "steps" && (
                <ol className="pm-steps">
                  {sec.items.map((item, idx) => (
                    <li key={item}><b>{idx + 1}</b> {item}</li>
                  ))}
                </ol>
              )}
              {sec.type === "cards" && (
                <div className="pm-cards">
                  {sec.items.map((c) => (
                    <div key={c.title} className="pm-card">
                      <strong>{c.title}</strong>
                      <span>{c.desc}</span>
                    </div>
                  ))}
                </div>
              )}
              {sec.type === "pills" && (
                <div className="pill-row">
                  {sec.items.map((p) => <span key={p} className="pill">{p}</span>)}
                </div>
              )}
              {sec.type === "matching" && (
                <>
                  <p>{sec.text}</p>
                  <div className="bars">
                    {sec.bars.map((b) => (
                      <div key={b.label} className="bar">
                        <span className="bar-label">{b.label}</span>
                        <div className="bar-track"><i style={{ "--w": b.width }} /></div>
                        <span className="bar-val">{b.val}</span>
                      </div>
                    ))}
                  </div>
                  <div className="levels">
                    {sec.levels.map((lv) => (
                      <span key={lv.title} className={`level ${lv.cls}`}>
                        <b>{lv.title}</b> {lv.range}
                      </span>
                    ))}
                  </div>
                  <p className="pm-note">{sec.note}</p>
                </>
              )}
            </section>
          ))}
        </div>

        <div className="pm-footer">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline btn-sm"
          >
            View on GitHub &#8599;
          </a>
        </div>
      </div>
    </div>
  );
}
