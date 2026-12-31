export const SITE = {
  brand: "TAHSEIN · REFATH",
  name: "Tahsein Rifath M",
  email: "m.tahseinrifath@gmail.com",
  whatsapp: "919789530496",
  linkedin: "https://linkedin.com/in/tahsein-refath-m",
  github: "https://github.com/tahseinrefath?tab=repositories",
  githubOwner: "tahseinrefath",
  githubRepo: "TAHSEIN-RIFATH-.M-Portfolio",
  resumeFile: "resume.pdf",
  resumeDownloadName: "TAHSEIN_REFATH_M_CV.pdf",
  urlText: "www.tahseinrifath.dev"
};

export const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About", isAbout: true },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" }
];

export const HERO_PILLS = [
  "Python",
  "Data Analytics",
  "Data Visualization",
  "Power BI",
  "MS Excel",
  "Flask & MySQL"
];

export const HERO_METRICS = [
  { value: "3", label: "Full-Stack Apps" },
  { value: "1st", label: "Celestra '26" },
  { value: "2", label: "ML Papers" },
  { value: "Immediate", label: "Joiner" }
];

export const RADAR_POINTS = [
  { cx: 130, cy: 39, label: "Python & Backend", score: "90%" },
  { cx: 198, cy: 98, label: "Data & AI (Pandas / ML)", score: "82%" },
  { cx: 171, cy: 176, label: "Web Frontend (HTML/CSS/JS)", score: "80%" },
  { cx: 89, cy: 176, label: "SQL & Databases", score: "75%" },
  { cx: 62, cy: 98, label: "BI & Tools (Power BI / Git)", score: "78%" }
];

export function levelWord(n) {
  if (n >= 85) return "Advanced";
  if (n >= 70) return "Proficient";
  if (n >= 55) return "Intermediate";
  return "Beginner";
}

export const SKILL_CATEGORIES = [
  {
    title: "Programming & Web",
    skills: [
      { name: "Python", level: 90 },
      { name: "HTML5", level: 85 },
      { name: "CSS3", level: 80 },
      { name: "Python Flask", level: 80 },
      { name: "JavaScript", level: 70 }
    ]
  },
  {
    title: "Data Analytics & BI",
    skills: [
      { name: "Pandas & NumPy", level: 82 },
      { name: "Data Visualization", level: 78 },
      { name: "MS Excel", level: 75 },
      { name: "MySQL & SQL", level: 75 },
      { name: "Power BI & Tableau", level: 70 }
    ]
  },
  {
    title: "Tools, ML & AI",
    skills: [
      { name: "VS Code", level: 85 },
      { name: "Prompt Engineering & AI", level: 75 },
      { name: "Scikit-learn & ML", level: 72 },
      { name: "Git & GitHub", level: 70 },
      { name: "R Programming", level: 62 }
    ]
  }
];

export const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Problem & Data",
    desc: "Audit the real bottleneck—whether it's canteen queues or messy spreadsheets—and validate inputs before writing logic."
  },
  {
    num: "02",
    title: "Schema & Design",
    desc: "Structure clean relational tables in MySQL/SQLite and sketch focused, accessible interfaces."
  },
  {
    num: "03",
    title: "Backend & AI",
    desc: "Build modular Flask routes, Pandas/Scikit-learn pipelines, and clear APIs with zero silent assumptions."
  },
  {
    num: "04",
    title: "Test & Ship",
    desc: "Verify edge cases with automated tests, optimize responsiveness, and deploy cleanly for real users."
  }
];

export const AI_TOOLS = ["Claude", "ChatGPT", "Gemini", "Antigravity", "Prompt Engineering"];

export const AI_PILLARS = [
  {
    step: "01 · Prompt Precision",
    title: "Structured Prompting",
    desc: "I translate project goals into clear, constraint-driven prompts—specifying tech stack, data rules, and edge cases so AI generates clean, relevant solutions."
  },
  {
    step: "02 · Full Ownership",
    title: "Review & Control",
    desc: "I never depend blindly on AI output. I direct the architecture, inspect every line of code, test edge cases manually, and refine the result to match my exact standards."
  },
  {
    step: "03 · Practical Delivery",
    title: "Faster Web & App Building",
    desc: "By pairing Claude, ChatGPT, Gemini, and Antigravity with strong fundamentals in Python, Flask, and Data Analytics, I move from idea to working software rapidly."
  }
];

export const PROJECTS = [
  {
    id: "canteen",
    kicker: "Project 01 · Final-year project",
    title: "Nehru Canteen Management System",
    categories: ["fullstack"],
    flip: false,
    image: "images/projects/canteen.jpg",
    imageAlt: "Nehru Canteen Management System screenshot",
    badge: "🏆 1st Place · Celestra '26",
    liveLabel: "Live Token Queue",
    repoUrl: "https://github.com/tahseinrefath?tab=repositories",
    stats: [
      { value: "1st", label: "Celestra '26 Software Expo" },
      { value: "Token", label: "Based order flow" },
      { value: "Full-stack", label: "Flask + MySQL" }
    ],
    pills: ["Python", "Flask", "MySQL", "HTML", "CSS", "JavaScript"],
    summary:
      "A web-based canteen system for Nehru College that replaces long counter queues with online ordering, digital tokens and live order tracking.",
    points: [
      "Students and staff order food online and make payments",
      "Every order gets a digital token for quick pick-up",
      "Live order tracking with food category management",
      "Reports for canteen staff to review sales and orders"
    ],
    tabs: [
      {
        id: "overview",
        label: "Overview",
        sections: [
          {
            heading: "Overview",
            type: "paragraph",
            text: "A web-based canteen management system built for Nehru College. Students and staff can browse food categories, order online, pay, and receive a digital token — so nobody has to stand in a long queue just to place or collect an order."
          },
          {
            heading: "The problem",
            type: "list",
            items: [
              "Long food queues at the canteen counter during busy hours",
              "Orders taken and tracked manually, which slows everyone down"
            ]
          }
        ]
      },
      {
        id: "engine",
        label: "Features",
        sections: [
          {
            heading: "What the system does",
            type: "cards",
            items: [
              { title: "Online ordering", desc: "Browse categories and place orders from any device" },
              { title: "Payments", desc: "Pay online as part of the order flow" },
              { title: "Digital tokens", desc: "Token-based order management for quick pick-up" },
              { title: "Live tracking", desc: "Follow an order from placed to ready" },
              { title: "Category management", desc: "Staff keep food categories and items up to date" },
              { title: "Reports", desc: "Generate reports to review canteen activity" }
            ]
          }
        ]
      },
      {
        id: "tech",
        label: "Tech & Outcome",
        sections: [
          {
            heading: "Tech stack",
            type: "pills",
            items: ["Python", "Flask", "MySQL", "HTML", "CSS", "JavaScript"]
          },
          {
            heading: "Outcome",
            type: "paragraph",
            text: "Won first place at the Celestra '26 Technical Fest — Software Expo at Nehru Arts and Science College, and gave me hands-on experience building a complete full-stack application from database to interface."
          }
        ]
      }
    ]
  },
  {
    id: "lostfound",
    kicker: "Project 02 · Full-stack web application",
    title: "Digital Lost & Found System",
    categories: ["fullstack"],
    flip: true,
    image: "images/projects/lostfound.jpg",
    imageAlt: "Digital Lost and Found System screenshot",
    badge: "🔍 Smart Matching",
    liveLabel: "Active Match Scan",
    repoUrl: "https://github.com/tahseinrefath?tab=repositories",
    stats: [
      { value: "13", label: "Interface languages" },
      { value: "5", label: "Weighted match factors" },
      { value: "3", label: "Match levels" }
    ],
    pills: ["Python", "Flask", "MySQL", "Jinja2", "HTML", "CSS", "JavaScript"],
    summary:
      "One central platform to report lost and found items, manage reports from a dashboard, and automatically find possible matches with a similarity score.",
    points: [
      "Report lost or found items with details and an optional image",
      "Smart matching compares name, category, location, description and date",
      "Personal dashboard to edit or delete your own reports",
      "13-language interface, including right-to-left Arabic"
    ],
    tabs: [
      {
        id: "overview",
        label: "Overview",
        sections: [
          {
            heading: "Overview",
            type: "paragraph",
            text: "A centralized web application for reporting lost and found items, managing reports, and automatically identifying possible matches. Users create an account, report a lost or found item with location, date, contact details and an optional image, and track everything from a personal dashboard."
          },
          {
            heading: "The problem",
            type: "list",
            items: [
              "Lost and found information is scattered across notice boards, messages and word of mouth",
              "People often don't know where to report a lost or found item",
              "Searching manually for a matching item takes a long time and details get missed"
            ]
          },
          {
            heading: "How it works",
            type: "steps",
            items: [
              "Register / log in",
              "Report lost or found",
              "Flask validates & saves to MySQL",
              "Matching service compares records",
              "Matches shown with a score"
            ]
          }
        ]
      },
      {
        id: "engine",
        label: "Matching & Modules",
        sections: [
          {
            heading: "Smart matching engine",
            type: "matching",
            text: "Each lost item is compared with found items using a weighted similarity score. Item names and descriptions use word-set similarity; the same category scores full marks; dates score 100 for the same day and drop by 25 for each extra day (0 after three days).",
            bars: [
              { label: "Item name", width: "100%", val: "40%" },
              { label: "Category", width: "50%", val: "20%" },
              { label: "Location", width: "50%", val: "20%" },
              { label: "Description", width: "25%", val: "10%" },
              { label: "Date", width: "25%", val: "10%" }
            ],
            levels: [
              { cls: "high", title: "High", range: "75% and above" },
              { cls: "medium", title: "Medium", range: "50% – 74%" },
              { cls: "low", title: "Possible", range: "40% – 49%" }
            ],
            note: "Minimum match threshold is 40%, and up to 10 matches are shown per item."
          },
          {
            heading: "Main modules",
            type: "pills",
            items: ["Home", "Registration", "Login", "Dashboard", "Report Lost", "Report Found", "Smart Matching", "Matches", "Item Card", "Language Support"]
          },
          {
            heading: "Languages",
            type: "paragraph",
            text: "English, Tamil, Hindi, Telugu, Malayalam, Kannada, French, German, Spanish, Arabic, Japanese, Chinese and Korean — with Arabic displayed right-to-left."
          }
        ]
      },
      {
        id: "tech",
        label: "Tech & Security",
        sections: [
          {
            heading: "Tech stack",
            type: "cards",
            items: [
              { title: "Python + Flask", desc: "Backend routes, sessions, templates and request handling" },
              { title: "MySQL", desc: "Relational storage for users and lost/found records" },
              { title: "HTML, CSS, JavaScript", desc: "Responsive pages, validation, image preview, password visibility" },
              { title: "Jinja2 + JSON", desc: "Dynamic pages and translation files for 13 languages" }
            ]
          },
          {
            heading: "Database",
            type: "paragraph",
            text: "Three tables — users, lost_items and found_items. One user can create many lost and found reports; the user_id field links each report to its owner."
          },
          {
            heading: "Security & validation",
            type: "list",
            items: [
              "Login-protected routes check for an active user session",
              "Edit and delete actions verify both the item ID and the logged-in user ID",
              "Uploaded filenames are sanitized and saved with unique names; only allowed image types, max 5 MB",
              "Required fields validated, with 10-digit phone numbers; database queries use parameterized values"
            ]
          },
          {
            heading: "Planned improvements",
            type: "pills",
            items: ["Image similarity", "Email / SMS alerts", "Map search", "Admin panel", "Verified claims"]
          }
        ]
      }
    ]
  },
  {
    id: "detective",
    kicker: "Project 03 · AI & Data Analytics",
    title: "AI Business Detective",
    categories: ["fullstack", "ai-data"],
    flip: false,
    image: "images/projects/detective.jpg",
    imageAlt: "AI Business Detective dashboard screenshot",
    badge: "🔍 AI + Analytics",
    liveLabel: "Anomaly Engine Active",
    repoUrl: "https://github.com/tahseinrefath?tab=repositories",
    stats: [
      { value: "6+", label: "File formats supported" },
      { value: "2", label: "Anomaly engines" },
      { value: "48", label: "Automated tests" }
    ],
    pills: ["Python", "Flask", "Pandas", "Scikit-learn", "Plotly", "SQLite / PostgreSQL", "Claude AI"],
    summary:
      "An AI-powered business performance analysis system that cleans messy sales files, builds interactive dashboards, pinpoints which products and regions drove profit shifts, and explains the evidence in plain English.",
    points: [
      "Multi-format ingestion (CSV, Excel, ODS, JSON, PDF, Power BI) with smart column mapping and automated cleaning",
      "Interactive Plotly dashboard with filters, region × product heatmap, discount-margin analysis, and trend projection",
      "Month-over-month contributor ranking & anomaly detection via Robust Z-Score and Isolation Forest",
      "Rule-based plain-English explainer (with optional Claude LLM), What-If Lab, Health Score, and HTML/PDF reports"
    ],
    tabs: [
      {
        id: "overview",
        label: "Overview",
        sections: [
          {
            heading: "Overview",
            type: "paragraph",
            text: "An AI-powered business performance analysis system built with Flask and Pandas. Users upload a sales file in almost any format — CSV, TSV/TXT, Excel (.xlsx, .xlsm, .xls), OpenDocument (.ods), JSON, PDF tables, or Power BI (.pbix) — and the app cleans the data, builds an interactive dashboard, ranks which products and regions drove a rise or fall, flags unusual days, explains the evidence in plain English, and exports a self-contained HTML/PDF report."
          },
          {
            heading: "The problem",
            type: "list",
            items: [
              "Real-world business spreadsheets arrive messy — with duplicate rows, currency symbols, inconsistent casing, bad dates, and missing values",
              "Standard dashboards show what happened, but not where a profit drop occurred or which underlying drivers (orders, price, margin, discount) moved alongside it",
              "Missing profit is often silently zeroed out by naive tools, distorting totals and hiding data-quality gaps"
            ]
          },
          {
            heading: "How it works",
            type: "steps",
            items: [
              "Upload & map columns",
              "Pandas cleans & scores quality",
              "Dashboard & anomaly scan",
              "Rank contributors & drivers",
              "Plain-English findings & report"
            ]
          }
        ]
      },
      {
        id: "engine",
        label: "AI & Analytics Engine",
        sections: [
          {
            heading: "Core analytics & AI engine",
            type: "cards",
            items: [
              { title: "Data Cleaning & Quality Score", desc: "Strips currency symbols, standardizes text, parses ISO/day-first dates, removes exact duplicates, keeps missing profit blank (never 0), and scores data quality" },
              { title: "Contribution & Driver Analysis", desc: "Ranks month-over-month movers by Category, Region, Product, and Product × Region, then breaks down Order Count, Units, Avg Price, Margin, and Discount" },
              { title: "Dual Anomaly Detection", desc: "Combines Robust Z-Score (median + MAD) with scikit-learn Isolation Forest on daily sales, profit, and orders to flag unusual spikes or dips" },
              { title: "Plain-English Explainer", desc: "Deterministic rule-based engine by default (zero hallucination), with optional Anthropic Claude API integration to rewrite the same calculated evidence" }
            ]
          },
          {
            heading: "Standout features (v6)",
            type: "list",
            items: [
              "What-If Lab & Goals: Interactive simulator, monthly targets with daily pace tracking, and case notes",
              "Business Health Score: Transparent scoring formula paired with detective ranks and badges",
              "Data Explorer & Exports: Searchable, sortable, paginated data table with cleaned-data and contributors CSV downloads",
              "Command Palette (Ctrl+K): Fast keyboard navigation across views in a strict Obsidian · Chrome · Laser theme"
            ]
          }
        ]
      },
      {
        id: "tech",
        label: "Tech & Verification",
        sections: [
          {
            heading: "Tech stack",
            type: "cards",
            items: [
              { title: "Python + Flask", desc: "Blueprint architecture, CSRF protection, scrypt/pbkdf2 auth, 5-try lockout, and per-user dataset isolation" },
              { title: "Pandas + NumPy + Scikit-learn", desc: "Data cleaning, KPI & trend math, contribution ranking, and Isolation Forest anomaly detection" },
              { title: "Plotly + HTML / CSS / JS", desc: "Interactive charts (heatmaps, category donuts, trend projections), Data Explorer, and Command Palette" },
              { title: "SQLite / PostgreSQL + Pillow", desc: "User & dataset persistence, avatar cropping/re-encoding, and optional Claude LLM integration" }
            ]
          },
          {
            heading: "Engineering & verification",
            type: "paragraph",
            text: "Built on strict analytical rules: Python/Pandas compute every figure while the explainer only describes calculated numbers; partial latest months trigger a warning instead of a false decline; and an automated palette test enforces design consistency. Validated with 48 automated pytest tests, including a planted-decline demo case."
          }
        ]
      }
    ]
  }
];

export const RESEARCH_ITEMS = [
  {
    badge: "Research",
    year: "2 Papers",
    title: "Machine Learning Research Papers",
    desc: "Co-authored two machine learning research papers during my B.Sc. Computer Science with Data Science program—applying data preprocessing, feature analysis, and model evaluation.",
    pills: ["Machine Learning", "Data Analysis", "Research"]
  },
  {
    badge: "Hackathon",
    year: "Sep 2025",
    title: "Home Decoration & Organisation Hackathon",
    desc: "Collaborated under time constraints to design and prototype a structured solution for home decoration and space organisation workflows.",
    pills: ["Rapid Prototyping", "Problem Solving", "Teamwork"]
  }
];

export const CERTIFICATES = [
  { year: "2024", title: "Python for Data Science, AI & Development", org: "IBM · Coursera" },
  { year: "2024", title: "Introduction to Java", org: "LearnQuest · Coursera" },
  { year: "2025", title: "IoT Edge Computing and IoT Analytics", org: "Infosys Springboard" },
  { year: "2025", title: "R Programming", org: "Spoken Tutorial, IIT Bombay" },
  { year: "2025", title: "Full Stack Development using MERN", org: "Nehru Arts and Science College" },
  { year: "Lifetime", title: "Certified Python Associate (CPA)", org: "Accredion.org · MISAC, California - USA" }
];

export const ROLES = [
  {
    icon: "🐍",
    title: "Python Developer",
    desc: "Backend logic and web apps with Python, Flask and MySQL.",
    pills: ["Python", "Flask", "MySQL", "JavaScript"],
    linkText: "See: Digital Lost & Found →",
    href: "#projects"
  },
  {
    icon: "💻",
    title: "Software Developer",
    desc: "Full-stack development, from the database to a clean, responsive interface.",
    pills: ["HTML", "CSS", "JavaScript", "Flask", "GitHub"],
    linkText: "See: Nehru Canteen System →",
    href: "#projects"
  },
  {
    icon: "📈",
    title: "Data Analyst",
    desc: "Cleaning, analysing and visualising data to answer real questions.",
    pills: ["Python", "Pandas", "SQL", "Power BI", "R"],
    linkText: "See: AI Business Detective →",
    href: "#projects"
  }
];
