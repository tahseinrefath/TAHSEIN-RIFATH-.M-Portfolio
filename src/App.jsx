import { useCallback, useEffect, useMemo, useState } from "react";
import IntroCurtain from "./components/IntroCurtain";
import BackgroundParticles from "./components/BackgroundParticles";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DeveloperTerminal from "./components/DeveloperTerminal";
import Skills from "./components/Skills";
import MiniGame from "./components/MiniGame";
import Projects from "./components/Projects";
import ProjectModal from "./components/ProjectModal";
import {
  Achievements,
  AiWorkflow,
  Certificates,
  Contact,
  Footer,
  Journey,
  Research,
  Roles,
  Workflow
} from "./components/PortfolioSections";
import { AboutModal, CommandPalette, ResumeManagerModal } from "./components/Overlays";
import AiChatbot from "./components/AiChatbot";
import { SITE } from "./data/portfolioData";

export default function App() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const [scrollPct, setScrollPct] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [toastMsg, setToastMsg] = useState("");
  const [resumeVer, setResumeVer] = useState(() => localStorage.getItem("resumeVersion") || "");

  const resumeHref = resumeVer ? `${SITE.resumeFile}?v=${resumeVer}` : SITE.resumeFile;

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 2400);
  }, []);

  const copyEmail = useCallback(() => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(SITE.email).then(
        () => showToast("Email copied to clipboard!"),
        () => showToast(SITE.email)
      );
    } else {
      showToast(SITE.email);
    }
  }, [showToast]);

  // Scroll progress, active nav link, and Back-to-Top
  useEffect(() => {
    const sections = [...document.querySelectorAll("section[id]")];
    let ticking = false;
    let rafId = 0;

    const update = () => {
      ticking = false;
      const top = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const nextPct = Math.min(100, (top / docHeight) * 100);
        setScrollPct((prev) => (prev === nextPct ? prev : nextPct));
      }
      const nextBackTop = top > 480;
      setShowBackTop((prev) => (prev === nextBackTop ? prev : nextBackTop));

      let currentId = "home";
      for (const sec of sections) {
        if (top >= sec.offsetTop - 140) currentId = sec.id;
      }
      setActiveSection((prev) => (prev === currentId ? prev : currentId));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add("in");
          observer.unobserve(el);
          setTimeout(() => {
            el.classList.remove("reveal", "in");
            el.style.transitionDelay = "";
          }, 1100);
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el, idx) => {
      el.style.transitionDelay = `${(idx % 3) * 80}ms`;
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Cursor-tracking spotlight + subtle 3D tilt on cards (desktop fine pointer only, rAF throttled, zero lag)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const isDesktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const spotlightCards = document.querySelectorAll(
      ".project-feature, .tl-card, .achieve-card, .role-card, .prof-card, .research-card, .wf-step, .ai-card, .cert-card, .cert-feature, .contact-right"
    );
    const tiltSelector =
      ".prof-card, .wf-step, .ai-card, .tl-card, .research-card, .achieve-card, .cert-card, .cert-feature, .role-card, .counter, .term-card, .radar-card, .contact-right, .project-stats > div";
    const tiltCards = isDesktopPointer ? document.querySelectorAll(tiltSelector) : [];
    const handlers = [];

    spotlightCards.forEach((card) => {
      const onMove = (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      };
      card.addEventListener("mousemove", onMove, { passive: true });
      handlers.push([card, "mousemove", onMove]);
    });

    tiltCards.forEach((card) => {
      card.classList.add("tilt3d");
      let rafId = null;
      let rx = 0;
      let ry = 0;

      const onMove = (e) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const maxTilt = card.classList.contains("contact-right") ? 3.2 : 4.8;
        ry = (px - 0.5) * (maxTilt * 2);
        rx = (0.5 - py) * (maxTilt * 2);
        if (!rafId) {
          rafId = requestAnimationFrame(() => {
            card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
            card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
            card.style.setProperty("--tz", "8px");
            rafId = null;
          });
        }
      };

      const onLeave = () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--tz", "0px");
      };

      card.addEventListener("pointermove", onMove, { passive: true });
      card.addEventListener("pointerleave", onLeave, { passive: true });
      handlers.push([card, "pointermove", onMove]);
      handlers.push([card, "pointerleave", onLeave]);
    });

    return () => {
      handlers.forEach(([card, evt, fn]) => card.removeEventListener(evt, fn));
      tiltCards.forEach((card) => card.classList.remove("tilt3d"));
    };
  }, []);

  // Global keyboard shortcuts (Ctrl+K, Ctrl+Shift+R, Escape) + #manage-resume hash
  useEffect(() => {
    if (window.location.hash === "#manage-resume") setResumeOpen(true);
    const onHash = () => {
      if (window.location.hash === "#manage-resume") setResumeOpen(true);
    };
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "r") {
        e.preventDefault();
        setResumeOpen((v) => !v);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setResumeOpen(false);
        setAboutOpen(false);
        setChatOpen(false);
      }
    };
    window.addEventListener("hashchange", onHash);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const cmdActions = useMemo(
    () => [
      { label: "AI Business Detective", hint: "Project 03", run: () => setActiveProjectId("detective") },
      { label: "Digital Lost & Found System", hint: "Project 02", run: () => setActiveProjectId("lostfound") },
      { label: "Nehru Canteen Management System", hint: "Project 01", run: () => setActiveProjectId("canteen") },
      { label: "About Me", hint: "Overlay", run: () => setAboutOpen(true) },
      { label: "Ask AI Assistant", hint: "Chatbot", run: () => setChatOpen(true) },
      { label: "Developer Terminal (profile.py)", hint: "Interactive", run: () => document.getElementById("terminal")?.scrollIntoView({ behavior: "smooth" }) },
      { label: "Technical Skills", hint: "Section", run: () => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }) },
      { label: "Mini Game (Bug Squash)", hint: "Interactive", run: () => document.getElementById("arcade")?.scrollIntoView({ behavior: "smooth" }) },
      { label: "How I Build", hint: "Process", run: () => document.getElementById("workflow")?.scrollIntoView({ behavior: "smooth" }) },
      { label: "AI & Prompt Engineering", hint: "Section", run: () => document.getElementById("ai-workflow")?.scrollIntoView({ behavior: "smooth" }) },
      { label: "Featured Projects", hint: "Section", run: () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }) },
      { label: "Experience & Education", hint: "Section", run: () => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" }) },
      { label: "Research & Hackathons", hint: "Section", run: () => document.getElementById("research")?.scrollIntoView({ behavior: "smooth" }) },
      { label: "Certifications & Achievements", hint: "Section", run: () => document.getElementById("certificates")?.scrollIntoView({ behavior: "smooth" }) },
      { label: "Roles I'm Targeting", hint: "Section", run: () => document.getElementById("roles")?.scrollIntoView({ behavior: "smooth" }) },
      { label: "Contact Me", hint: "Section", run: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
      { label: "Copy Email Address", hint: SITE.email, run: copyEmail },
      {
        label: "Download Resume (PDF)",
        hint: "CV",
        run: () => {
          const a = document.createElement("a");
          a.href = resumeHref;
          a.download = SITE.resumeDownloadName;
          a.click();
        }
      },
      { label: "Manage / Update Resume", hint: "Owner (Ctrl+Shift+R)", run: () => setResumeOpen(true) }
    ],
    [copyEmail, resumeHref]
  );

  return (
    <>
      <BackgroundParticles />
      <div id="scrollProgress" className="scroll-progress" style={{ width: `${scrollPct}%` }} aria-hidden="true" />
      <IntroCurtain />
      <Navbar activeSection={activeSection} onOpenAbout={() => setAboutOpen(true)} onOpenCmd={() => setCmdOpen(true)} />

      <Hero resumeHref={resumeHref} onOpenAbout={() => setAboutOpen(true)} onCopyEmail={copyEmail} />
      <DeveloperTerminal />
      <Skills />
      <MiniGame />
      <Workflow />
      <AiWorkflow />
      <Projects onOpenProject={(id) => setActiveProjectId(id)} />
      <Journey />
      <Research />
      <Achievements />
      <Certificates />
      <Roles resumeHref={resumeHref} />
      <Contact onCopyEmail={copyEmail} />
      <Footer />

      <button
        type="button"
        id="backToTop"
        className={`back-to-top ${showBackTop ? "show" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        &#8593;
      </button>

      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} resumeHref={resumeHref} />
      <ProjectModal projectId={activeProjectId} onClose={() => setActiveProjectId(null)} />
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} actions={cmdActions} />
      <ResumeManagerModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        showToast={showToast}
        onUploaded={() => {
          const ver = String(Date.now());
          localStorage.setItem("resumeVersion", ver);
          setResumeVer(ver);
        }}
      />

      <div id="toast" className={`toast ${toastMsg ? "show" : ""}`} role="status" aria-live="polite">
        {toastMsg}
      </div>

      <AiChatbot
        open={chatOpen}
        onToggle={setChatOpen}
        onOpenProject={(id) => setActiveProjectId(id)}
        onOpenAbout={() => setAboutOpen(true)}
        onCopyEmail={copyEmail}
        resumeHref={resumeHref}
      />
    </>
  );
}
