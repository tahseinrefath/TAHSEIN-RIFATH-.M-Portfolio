import { useEffect, useRef, useState } from "react";
import {
  AI_PILLARS,
  AI_TOOLS,
  CERTIFICATES,
  RESEARCH_ITEMS,
  ROLES,
  SITE,
  WORKFLOW_STEPS
} from "../data/portfolioData";

export function Workflow() {
  return (
    <section id="workflow" className="workflow">
      <p className="eyebrow">— Process —</p>
      <h2 className="showcase-title">How I Build</h2>
      <p className="section-lead">From messy real-world requirements to tested, user-ready software.</p>
      <div className="wf-grid">
        {WORKFLOW_STEPS.map((st) => (
          <article key={st.num} className="wf-step reveal">
            <span className="wf-num">{st.num}</span>
            <h3>{st.title}</h3>
            <p>{st.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function AiWorkflow() {
  return (
    <section id="ai-workflow" className="ai-section">
      <p className="eyebrow">— AI &amp; Prompt Engineering —</p>
      <h2 className="showcase-title">Human-Led, AI-Accelerated</h2>
      <p className="section-lead">
        I treat AI tools as engineering collaborators—setting clear requirements, guiding the output, and reviewing every detail to keep full control of the final product.
      </p>
      <div className="ai-tools reveal" aria-label="AI Tools">
        {AI_TOOLS.map((tool) => (
          <span key={tool} className="ai-tool-chip"><b>&#9672;</b> {tool}</span>
        ))}
      </div>
      <div className="ai-grid">
        {AI_PILLARS.map((item) => (
          <article key={item.step} className="ai-card reveal">
            <span className="ai-step">{item.step}</span>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section id="experience" className="journey">
      <p className="eyebrow">— Experience &amp; Education —</p>
      <h2 className="showcase-title">My Journey So Far</h2>
      <p className="section-lead">Hands-on data experience from my internship, backed by a degree in Computer Science with Data Science.</p>
      <div className="journey-grid">
        <div className="journey-col">
          <h3 className="journey-head"><span>&#128188;</span> Experience</h3>
          <article className="tl-card reveal">
            <div className="tl-meta">
              <span className="tl-date">24 Nov &ndash; 8 Dec 2024</span>
              <span className="tl-chip">2-week internship</span>
            </div>
            <h4>R Programming Intern</h4>
            <p className="tl-org">Npro Technologies &middot; Remote &middot; Bangalore</p>
            <ul className="tl-points">
              <li>Cleaned and prepared datasets for analysis in R</li>
              <li>Created data visualizations with ggplot2</li>
              <li>Carried out statistical analysis to find patterns in data</li>
              <li>Transformed and reshaped data using dplyr and tidyr</li>
            </ul>
            <div className="pill-row">
              {["R", "dplyr", "ggplot2", "tidyr", "Data Cleaning", "Data Visualization"].map((p) => (
                <span key={p} className="pill">{p}</span>
              ))}
            </div>
          </article>
        </div>

        <div className="journey-col">
          <h3 className="journey-head"><span>&#127891;</span> Education</h3>
          <article className="tl-card reveal">
            <div className="tl-meta">
              <span className="tl-date">Class of 2026</span>
              <span className="tl-chip">CGPA 7.1 / 10</span>
            </div>
            <h4>B.Sc. Computer Science with Data Science</h4>
            <p className="tl-org">Nehru Arts and Science College &middot; Bharathiar University</p>
            <ul className="tl-points">
              <li>Programming, databases, web development and data analysis</li>
              <li>Final-year project: Nehru Canteen Management System &mdash; 1st place at Celestra '26</li>
              <li>Additional projects and certifications in Python, Java, IoT, R and MERN</li>
            </ul>
            <div className="pill-row">
              {["Python", "SQL", "Web Development", "Data Analysis"].map((p) => (
                <span key={p} className="pill">{p}</span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Research() {
  return (
    <section id="research" className="research">
      <p className="eyebrow">— Research &amp; Events —</p>
      <h2 className="showcase-title">Research &amp; Hackathons</h2>
      <p className="section-lead">Exploring machine learning research alongside hands-on competitive building.</p>
      <div className="research-grid">
        {RESEARCH_ITEMS.map((item) => (
          <article key={item.title} className="research-card reveal">
            <div className="rc-head">
              <span className="rc-badge">{item.badge}</span>
              <span className="rc-year">{item.year}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <div className="pill-row">
              {item.pills.map((p) => <span key={p} className="pill">{p}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const COUNTERS = [
  { target: 3, label: "Full-stack projects" },
  { target: 6, label: "Certifications" },
  { target: 12, label: "Tools & technologies" },
  { target: 13, label: "Languages in my Lost & Found app" }
];

export function Achievements() {
  const stripRef = useRef(null);
  const [vals, setVals] = useState(() => COUNTERS.map((c) => c.target));

  useEffect(() => {
    const el = stripRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.unobserve(el);
        const start = performance.now();
        const duration = 1200;
        const tick = (now) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setVals(COUNTERS.map((c) => Math.round(c.target * eased)));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="achievements" className="achieve">
      <p className="eyebrow">— At a Glance —</p>
      <h2 className="showcase-title">Highlights at a Glance</h2>

      <div ref={stripRef} className="counter-strip reveal">
        {COUNTERS.map((c, idx) => (
          <div key={c.label} className="counter">
            <strong><span className="count">{vals[idx]}</span></strong>
            <span>{c.label}</span>
          </div>
        ))}
      </div>

      <div className="achieve-grid">
        <article className="achieve-card reveal">
          <div className="achieve-icon" aria-hidden="true">&#127942;</div>
          <h3>Software Expo Winner</h3>
          <p>First place at the Celestra '26 Technical Fest for the Nehru Canteen Management System.</p>
        </article>
        <article className="achieve-card reveal">
          <div className="achieve-icon" aria-hidden="true">&#128736;</div>
          <h3>Full-Stack Builder</h3>
          <p>Built three complete Flask web applications &mdash; from database design and AI analytics to responsive interfaces.</p>
        </article>
        <article className="achieve-card reveal">
          <div className="achieve-icon" aria-hidden="true">&#128202;</div>
          <h3>Data-Ready</h3>
          <p>R Programming internship plus the IBM Python for Data Science certification &mdash; practice in cleaning, analysing and visualising data.</p>
        </article>
      </div>
    </section>
  );
}

export function Certificates() {
  return (
    <section id="certificates" className="certs">
      <p className="eyebrow">— Certifications —</p>
      <h2 className="showcase-title">Certifications &amp; Achievements</h2>

      <div className="cert-feature reveal">
        <div className="cert-trophy" aria-hidden="true">&#127942;</div>
        <div>
          <p className="cert-tag">Achievement &middot; 2026</p>
          <h3>Software Expo &mdash; First Place</h3>
          <p>Celestra '26 Technical Fest &middot; Nehru Arts and Science College</p>
        </div>
      </div>

      <div className="cert-grid">
        {CERTIFICATES.map((c) => (
          <div key={c.title} className="cert-card reveal">
            <span className="cert-year">{c.year}</span>
            <h3>{c.title}</h3>
            <p>{c.org}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Roles({ resumeHref }) {
  return (
    <section id="roles" className="roles">
      <p className="eyebrow">— Open to work —</p>
      <h2 className="showcase-title">Roles I'm Targeting</h2>
      <p className="section-lead">As a fresher, here is where my skills and projects fit best.</p>

      <div className="roles-grid">
        {ROLES.map((r) => (
          <article key={r.title} className="role-card reveal">
            <div className="role-icon" aria-hidden="true">{r.icon}</div>
            <h3>{r.title}</h3>
            <p>{r.desc}</p>
            <div className="pill-row">
              {r.pills.map((p) => <span key={p} className="pill">{p}</span>)}
            </div>
            <a className="role-link" href={r.href}>{r.linkText}</a>
          </article>
        ))}
      </div>

      <div className="roles-cta reveal">
        <a href="#contact" className="btn-solid">Contact Me</a>
        <a href={resumeHref} download={SITE.resumeDownloadName} className="btn-outline js-resume-link">
          Download Resume
        </a>
      </div>
    </section>
  );
}

export function Contact({ onCopyEmail }) {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(`Hi, I'm ${name.trim()}.\n\n${msg.trim()}`);
    window.open(`https://wa.me/${SITE.whatsapp}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-left">
        <h2>Let's work together</h2>
        <p>
          Have a role, project, or opportunity in mind? Send a message and
          I'll get back to you as soon as I can.
        </p>
        <div className="contact-icons">
          <a href={`mailto:${SITE.email}`} aria-label="Email">&#9993;</a>
          <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">&#9742;</a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
          <button type="button" id="copyEmailBtn" className="copy-email-btn" aria-label="Copy email address" onClick={onCopyEmail}>
            &#128203; Copy Email
          </button>
        </div>
      </div>

      <div className="contact-right">
        <h3>Send Message <span>DIRECT</span></h3>
        <p className="contact-sub">Opens directly in WhatsApp — quick, no spam, real reply.</p>
        <form id="waForm" onSubmit={handleSubmit}>
          <input
            type="text"
            id="waName"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <textarea
            id="waMsg"
            placeholder="Write your message..."
            rows={5}
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            required
          />
          <button type="submit">Send Message &#10148;</button>
        </form>
        <p className="reply-note"><span className="dot" /> Usually replies within a few hours</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <p className="follow-label">Follow Me</p>
      <div className="social-row">
        <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
        <a href={`mailto:${SITE.email}`} aria-label="Email">&#9993;</a>
        <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">&#9742;</a>
      </div>
      <p className="copyright">Copyright &copy; 2026 All Rights Reserved | Built by <b>{SITE.name}</b></p>
    </footer>
  );
}
