import { useEffect, useRef, useState } from "react";
import { SITE } from "../data/portfolioData";

const KB = {
  greeting: {
    keywords: ["hi", "hello", "hey", "greetings", "good morning", "good afternoon", "good evening", "yo", "hola"],
    reply: () =>
      "Hi there! I'm **Tahsein's AI Assistant**. I can tell you about his **projects** (like *AI Business Detective* or *Nehru Canteen System*), his **Python & Data Analytics skills**, **internship**, **research**, or help you **download his CV** and **contact him**. What would you like to know?",
    actions: [
      { label: "Top Projects", prompt: "Tell me about your projects" },
      { label: "Skills & Tech", prompt: "What are your technical skills?" },
      { label: "Availability", prompt: "Are you available to join immediately?" }
    ]
  },
  thanks: {
    keywords: ["thank", "thanks", "thx", "awesome", "great", "nice", "cool", "helpful"],
    reply: () =>
      "You're very welcome! Let me know if you'd like to explore any project in detail, inspect his tech stack, or reach out directly.",
    actions: [
      { label: "Copy Email", type: "copyEmail" },
      { label: "Download CV", type: "downloadCV" }
    ]
  },
  about: {
    keywords: ["who", "tahsein", "refath", "rifath", "yourself", "about", "bio", "background", "introduce", "summary", "profile"],
    reply: () =>
      "**Tahsein Refath M** is an entry-level **Python Developer, Web Developer, and Data Analyst** (B.Sc. Computer Science with Data Science, Class of 2026, CGPA 7.1/10).\n\nHe builds full-stack **Python/Flask/MySQL** applications and turns messy datasets into clear insights using **Pandas, Scikit-learn, MS Excel, Power BI, and Tableau**. He's an **immediate joiner** based in Tamil Nadu and open to roles in **Bengaluru or Remote**.",
    actions: [
      { label: "Open About Me", type: "openAbout" },
      { label: "Download CV", type: "downloadCV" }
    ]
  },
  availability: {
    keywords: ["available", "join", "immediate", "notice", "relocate", "bengaluru", "bangalore", "remote", "location", "hire", "why", "role", "job", "open"],
    reply: () =>
      "Tahsein is an **Immediate Joiner** (Class of 2026) actively targeting **Python Developer, Software/Web Developer, and Data Analyst** roles in **Bengaluru or Remote**.\n\n**Why he stands out:**\n• Won **1st Place at Celestra '26** for a live full-stack campus system\n• Built **AI Business Detective** with 48 automated pytest tests & Dual Anomaly Detection\n• Combines backend engineering with practical **Data Analytics (Excel, Power BI, Pandas, R)**",
    actions: [
      { label: "Copy Email", type: "copyEmail" },
      { label: "Contact Section", type: "scroll", target: "#contact" }
    ]
  },
  skills: {
    keywords: ["skill", "skills", "stack", "tech", "technology", "technologies", "language", "languages", "python", "flask", "mysql", "sql", "javascript", "html", "css", "excel", "power bi", "powerbi", "tableau", "pandas", "numpy", "scikit", "plotly", "r programming", "git", "github", "vs code", "react"],
    reply: (q) => {
      if (q.includes("excel") || q.includes("power bi") || q.includes("powerbi") || q.includes("tableau") || q.includes("analytics") || q.includes("visualization")) {
        return "On the **Data Analytics & BI** side, Tahsein works with **MS Excel** (Pivot Tables, Charts, VLOOKUP), **Power BI**, **Tableau**, **Plotly**, **Pandas**, **NumPy**, **Scikit-learn**, and **R** (`dplyr`, `ggplot2`, `tidyr`) for data cleaning, KPI tracking, and anomaly detection.";
      }
      if (q.includes("python") || q.includes("flask") || q.includes("mysql") || q.includes("backend") || q.includes("web") || q.includes("react")) {
        return "On the **Development** side, Tahsein builds full-stack apps with **Python**, **Flask** (Blueprints, Jinja2, auth/CSRF), **MySQL / SQLite / PostgreSQL**, **HTML5**, **CSS3**, **JavaScript**, and **React.js**, managed with **Git & GitHub** in **VS Code**.";
      }
      return "Tahsein bridges **Development** and **Data Analytics**:\n• **Programming & Web:** Python, Flask, React.js, JavaScript, HTML5, CSS3, SQL\n• **Databases:** MySQL, SQLite, PostgreSQL\n• **Data & AI:** Pandas, NumPy, Scikit-learn, Plotly, MS Excel, Power BI, Tableau, R\n• **Tools:** Git, GitHub, VS Code";
    },
    actions: [{ label: "Jump to Skills", type: "scroll", target: "#skills" }]
  },
  ai_tools: {
    keywords: ["ai", "claude", "chatgpt", "gemini", "antigravity", "prompt", "llm", "agentic"],
    reply: () =>
      "Tahsein uses **Claude, ChatGPT, Gemini, and Antigravity** as engineering collaborators—writing structured, constraint-driven prompts while keeping **full human control** over architecture, code review, and testing.\n\nIn **AI Business Detective**, he also integrated an optional **Anthropic Claude API** layer on top of deterministic Pandas/rule-based calculations so numbers are never hallucinated.",
    actions: [{ label: "AI & Prompt Section", type: "scroll", target: "#ai-workflow" }]
  },
  detective: {
    keywords: ["detective", "business detective", "third project", "project 3", "anomaly", "isolation forest", "z-score", "what-if", "health score"],
    topic: "detective",
    reply: () =>
      "**AI Business Detective** (Project 03) is a Flask + Pandas business performance analytics app:\n• **Multi-format ingestion:** CSV, TSV, Excel, ODS, JSON, PDF tables, and Power BI (`.pbix`) with smart column mapping\n• **Data Cleaning:** Standardizes text/currency, keeps missing profit blank (never `0`), and computes a Data Quality Score\n• **Root-Cause & Anomaly Engine:** Ranks month-over-month contributors by Product/Region/Category and flags unusual days using **Robust Z-Score + Scikit-learn Isolation Forest**\n• **Extras:** Plotly heatmaps, What-If Lab, Business Health Score, `Ctrl+K` palette, HTML/PDF reports, and **48 pytest tests**.",
    actions: [{ label: "Open Project Details", type: "openProject", target: "detective" }]
  },
  canteen: {
    keywords: ["canteen", "nehru", "celestra", "first project", "project 1", "token", "food", "prize", "award", "1st"],
    topic: "canteen",
    reply: () =>
      "**Nehru Canteen Management System** (Project 01) won **1st Place at the Celestra '26 Software Expo**!\n\nBuilt with **Python, Flask, MySQL, HTML, CSS, and JavaScript**, it replaces long campus canteen queues with online ordering, payments, **digital tokens**, live order tracking, category management, and staff sales reports.",
    actions: [{ label: "Open Project Details", type: "openProject", target: "canteen" }]
  },
  lostfound: {
    keywords: ["lost", "found", "second project", "project 2", "matching", "similarity", "arabic", "13 languages"],
    topic: "lostfound",
    reply: () =>
      "**Digital Lost & Found System** (Project 02) is a full-stack **Flask + MySQL** platform for reporting lost/found items and automatically finding matches.\n\nIt uses a **5-factor weighted similarity engine** (Item Name 40%, Category 20%, Location 20%, Description 10%, Date 10%), personal dashboards, image upload validation, and a **13-language interface** including right-to-left Arabic.",
    actions: [{ label: "Open Project Details", type: "openProject", target: "lostfound" }]
  },
  projects: {
    keywords: ["project", "projects", "work", "built", "build", "portfolio", "app", "apps", "best"],
    reply: (q) => {
      if (q.includes("data") || q.includes("analyst") || q.includes("best")) {
        return "For **Data Analyst** roles, his strongest project is **AI Business Detective** (Pandas, Scikit-learn Isolation Forest, Plotly, KPI & contributor analysis). For **Full-Stack Web** roles, check out **Nehru Canteen Management System** (1st Place, Celestra '26) and **Digital Lost & Found System** (weighted matching + 13 languages).";
      }
      return "Tahsein has built **3 full-stack Python/Flask projects**:\n1. **Nehru Canteen Management System** — 1st Place at Celestra '26 (Flask + MySQL + digital tokens)\n2. **Digital Lost & Found System** — 5-factor smart matching + 13 languages\n3. **AI Business Detective** — Multi-format sales cleaner, Plotly dashboard, Isolation Forest anomalies & plain-English insights.\n\nAsk me about any of them for a deep dive!";
    },
    actions: [{ label: "View Projects", type: "scroll", target: "#projects" }]
  },
  experience: {
    keywords: ["experience", "intern", "internship", "npro", "work experience", "company"],
    reply: () =>
      "Tahsein completed a **2-week R Programming Internship** at **Npro Technologies** (Remote, Bangalore · Nov–Dec 2024), where he cleaned datasets, reshaped data using **dplyr** and **tidyr**, performed statistical analysis, and built visualizations with **ggplot2**.",
    actions: [{ label: "View Experience", type: "scroll", target: "#experience" }]
  },
  education: {
    keywords: ["education", "degree", "college", "university", "cgpa", "gpa", "study", "school", "graduate", "2026"],
    reply: () =>
      "Tahsein graduated in **2026** with a **B.Sc. in Computer Science with Data Science** from **Nehru Arts and Science College** (Bharathiar University), holding a **CGPA of 7.1 / 10**.",
    actions: [{ label: "View Education", type: "scroll", target: "#experience" }]
  },
  research: {
    keywords: ["research", "paper", "papers", "publication", "hackathon", "certificate", "certifications", "ibm", "coursera", "infosys", "mern", "accredion", "cpa", "misac"],
    reply: () =>
      "Tahsein has **co-authored two Machine Learning research papers**, participated in a **September 2025 Hackathon**, won **1st Place at Celestra '26**, and holds 6 certifications:\n• **Accredion.org (MISAC, California - USA)** — Certified Python Associate (CPA), Lifetime validity\n• **IBM** — Python for Data Science, AI & Development\n• **IIT Bombay (Spoken Tutorial)** — R Programming\n• **Infosys Springboard** — IoT Edge Computing & Analytics\n• **LearnQuest** — Introduction to Java\n• **Nehru Arts & Science College** — Full Stack MERN",
    actions: [
      { label: "Research & Hackathons", type: "scroll", target: "#research" },
      { label: "Certificates", type: "scroll", target: "#certificates" }
    ]
  },
  contact: {
    keywords: ["contact", "email", "mail", "phone", "whatsapp", "linkedin", "reach", "cv", "resume", "download"],
    reply: () =>
      "You can reach Tahsein directly at:\n• **Email:** `m.tahseinrifath@gmail.com`\n• **WhatsApp / Phone:** `+91-97895 30496`\n• **LinkedIn:** `linkedin.com/in/tahsein-refath-m`\n• **GitHub:** `github.com/tahseinrefath`\n\nUse the buttons below to copy his email or download his latest CV!",
    actions: [
      { label: "Copy Email", type: "copyEmail" },
      { label: "Download CV", type: "downloadCV" },
      { label: "Go to Contact", type: "scroll", target: "#contact" }
    ]
  }
};

function formatMarkdown(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/`(.+?)`/g, "<code>$1</code>")
    .replace(/\n/g, "<br>");
}

const WELCOME_MSG = {
  id: "welcome",
  role: "bot",
  html: formatMarkdown(
    "Hi! I'm **Tahsein's AI Assistant**. Ask me anything about his **projects**, **Python & Data Analytics skills**, **internship**, **research**, or **availability**!"
  ),
  actions: [
    { label: "AI Business Detective", prompt: "Tell me about AI Business Detective" },
    { label: "Skills & Power BI", prompt: "What are your Data Analytics and Python skills?" },
    { label: "Why hire Tahsein?", prompt: "Why should we hire Tahsein?" }
  ]
};

export default function AiChatbot({ open, onToggle, onOpenProject, onOpenAbout, onCopyEmail, resumeHref }) {
  const [messages, setMessages] = useState([WELCOME_MSG]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const lastTopicRef = useRef(null);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, typing]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 180);
  }, [open]);

  const scoreIntent = (query) => {
    const q = query.toLowerCase().trim();
    const followUpHints = ["more", "detail", "details", "tech", "stack", "how", "it", "that", "explain"];
    if (
      lastTopicRef.current &&
      q.split(/\s+/).length <= 6 &&
      followUpHints.some((h) => q.includes(h)) &&
      !Object.values(KB).some((entry) => entry.topic !== lastTopicRef.current && entry.keywords.some((k) => q.includes(k)))
    ) {
      return [lastTopicRef.current];
    }

    const scored = [];
    for (const [id, entry] of Object.entries(KB)) {
      let score = 0;
      for (const kw of entry.keywords) {
        if (kw.includes(" ")) {
          if (q.includes(kw)) score += 4;
        } else {
          const re = new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
          if (re.test(q)) score += 3;
          else if (q.includes(kw) && kw.length >= 4) score += 1.5;
        }
      }
      if (score > 0) scored.push({ id, score });
    }
    scored.sort((a, b) => b.score - a.score);
    if (!scored.length) return [];
    if (scored.length >= 2 && scored[1].score >= 3 && scored[0].id !== "greeting" && scored[1].id !== "greeting") {
      return [scored[0].id, scored[1].id];
    }
    return [scored[0].id];
  };

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: "user", html: formatMarkdown(trimmed), actions: [] }]);
    setInput("");
    setTyping(true);

    const delay = 360 + Math.min(420, trimmed.length * 10);
    setTimeout(() => {
      setTyping(false);
      const intents = scoreIntent(trimmed);
      let replyText;
      let actions;
      if (!intents.length) {
        replyText =
          "I'm focused on **Tahsein Refath M's** portfolio—I can answer questions about his **3 projects**, **Python & Data Analytics skills**, **internship**, **research papers**, or **contact/CV**. Try asking one of the topics below!";
        actions = [
          { label: "AI Business Detective", prompt: "Tell me about AI Business Detective" },
          { label: "Skills & Tech", prompt: "What skills does Tahsein have?" },
          { label: "Contact & CV", prompt: "How can I contact Tahsein?" }
        ];
      } else {
        const primary = KB[intents[0]];
        if (primary.topic) lastTopicRef.current = primary.topic;
        replyText = intents.map((id) => KB[id].reply(trimmed.toLowerCase())).join("\n\n");
        actions = primary.actions || [];
      }
      setMessages((prev) => [...prev, { id: `b-${Date.now()}`, role: "bot", html: formatMarkdown(replyText), actions }]);
    }, delay);
  };

  const runAction = (act) => {
    if (act.prompt) sendMessage(act.prompt);
    else if (act.type === "scroll") document.querySelector(act.target)?.scrollIntoView({ behavior: "smooth" });
    else if (act.type === "openProject") onOpenProject(act.target);
    else if (act.type === "openAbout") onOpenAbout();
    else if (act.type === "copyEmail") onCopyEmail();
    else if (act.type === "downloadCV") {
      const a = document.createElement("a");
      a.href = resumeHref;
      a.download = SITE.resumeDownloadName;
      a.click();
    }
  };

  return (
    <>
      <button
        type="button"
        id="aiChatFab"
        className={`ai-chat-fab ${open ? "is-open" : ""}`}
        aria-label="Open AI Portfolio Assistant"
        aria-expanded={open}
        aria-controls="aiChatPanel"
        onClick={() => onToggle(!open)}
      >
        <span className="ai-fab-icon" aria-hidden="true">&#10024;</span>
        <span className="ai-fab-label">Ask AI</span>
      </button>

      <aside
        id="aiChatPanel"
        className={`ai-chat-panel ${open ? "open" : ""}`}
        role="dialog"
        aria-label="Tahsein AI Assistant"
        aria-hidden={!open}
      >
        <div className="ai-chat-head">
          <div className="ai-chat-id">
            <span className="ai-avatar" aria-hidden="true">TR</span>
            <div>
              <h4>Tahsein AI Assistant</h4>
              <p><i className="dot" /> Online &middot; Ask about skills &amp; projects</p>
            </div>
          </div>
          <div className="ai-head-btns">
            <button
              type="button"
              className="ai-icon-btn"
              title="Reset conversation"
              aria-label="Reset conversation"
              onClick={() => {
                lastTopicRef.current = null;
                setMessages([WELCOME_MSG]);
              }}
            >
              &#8635;
            </button>
            <button
              type="button"
              className="ai-icon-btn"
              title="Close chat"
              aria-label="Close chat"
              onClick={() => onToggle(false)}
            >
              &times;
            </button>
          </div>
        </div>

        <div ref={listRef} className="ai-chat-messages" aria-live="polite">
          {messages.map((m) => (
            <div key={m.id} className={`ai-msg ${m.role}`}>
              <div className="ai-bubble" dangerouslySetInnerHTML={{ __html: m.html }} />
              {m.actions?.length > 0 && (
                <div className="ai-msg-actions">
                  {m.actions.map((act) => (
                    <button key={act.label} type="button" className="ai-act-btn" onClick={() => runAction(act)}>
                      {act.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          {typing && (
            <div className="ai-msg bot ai-typing-wrap">
              <div className="ai-bubble ai-typing"><span /><span /><span /></div>
            </div>
          )}
        </div>

        <div className="ai-chat-quick">
          <button type="button" onClick={() => sendMessage("What are your technical skills?")}>Skills</button>
          <button type="button" onClick={() => sendMessage("Tell me about your projects")}>Projects</button>
          <button type="button" onClick={() => sendMessage("Tell me about your internship and education")}>Experience</button>
          <button type="button" onClick={() => sendMessage("How can I contact Tahsein or get his CV?")}>Contact &amp; CV</button>
        </div>

        <form
          className="ai-chat-form"
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
        >
          <input
            ref={inputRef}
            type="text"
            placeholder="Ask about projects, skills, CV..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            autoComplete="off"
            required
          />
          <button type="submit" aria-label="Send message">&#10148;</button>
        </form>
      </aside>
    </>
  );
}
