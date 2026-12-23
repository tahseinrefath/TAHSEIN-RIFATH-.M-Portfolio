// ----- Intro typing effect & click-to-skip -----
const introEl = document.getElementById("intro");
const introUrl = document.getElementById("introUrl");
const urlText = "www.tahseinrifath.dev";
let i = 0;
function typeUrl() {
  if (i <= urlText.length) {
    introUrl.textContent = urlText.slice(0, i);
    i++;
    setTimeout(typeUrl, 55);
  }
}
setTimeout(typeUrl, 500);
if (introEl) {
  introEl.addEventListener("click", () => introEl.classList.add("intro-exit"));
}

// ----- Live clock -----
const clockEl = document.getElementById("clock");
function updateClock() {
  const now = new Date();
  let h = now.getHours();
  const m = now.getMinutes().toString().padStart(2, "0");
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  clockEl.textContent = `${h}:${m} ${ampm}`;
}
updateClock();
setInterval(updateClock, 1000 * 30);

// ----- Mobile menu -----
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
menuBtn.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("show");
  menuBtn.setAttribute("aria-expanded", isOpen);
});
document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", () => menu.classList.remove("show"));
});

// ----- About overlay -----
const aboutOverlay = document.getElementById("aboutOverlay");
document.getElementById("aboutMeBtn").addEventListener("click", () => {
  aboutOverlay.classList.add("open");
});
document.getElementById("aboutBackBtn").addEventListener("click", () => {
  aboutOverlay.classList.remove("open");
});
aboutOverlay.addEventListener("click", (e) => {
  if (e.target === aboutOverlay) aboutOverlay.classList.remove("open");
});
// Navbar "About" link opens the About Me overlay
document.querySelectorAll('a[href="#about"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    aboutOverlay.classList.add("open");
  });
});

// ----- Scroll reveal -----
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.classList.add("in");
          revealObserver.unobserve(el);
          // once revealed, hand the element back to its normal hover styles
          setTimeout(() => {
            el.classList.remove("reveal", "in");
            el.style.transitionDelay = "";
          }, 1100);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el, idx) => {
    // small stagger for cards that sit side by side
    el.style.transitionDelay = (idx % 3) * 80 + "ms";
    revealObserver.observe(el);
  });
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

// ----- Project detail modal -----
const projectModal = document.getElementById("projectModal");
const pmTitle = document.getElementById("pmTitle");
const pmKicker = document.getElementById("pmKicker");
const pmTabs = document.getElementById("pmTabs");
const pmBody = document.getElementById("pmBody");
const pmClose = document.getElementById("pmClose");
let lastTrigger = null;

function setupModalTabs() {
  pmTabs.innerHTML = "";
  const sections = [...pmBody.querySelectorAll(".pm-section[data-tab]")];
  if (!sections.length) return;

  const tabs = [];
  sections.forEach((sec) => {
    const id = sec.dataset.tab;
    if (!tabs.some((t) => t.id === id)) {
      tabs.push({ id, label: sec.dataset.tabLabel || id });
    }
  });

  function activateTab(tabId) {
    pmTabs.querySelectorAll(".pm-tab").forEach((btn) => {
      const isActive = btn.dataset.tab === tabId;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive);
    });
    sections.forEach((sec) => {
      sec.style.display = sec.dataset.tab === tabId ? "" : "none";
    });
    projectModal.querySelector(".proj-modal-card").scrollTop = 0;
  }

  tabs.forEach((tab) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pm-tab";
    btn.dataset.tab = tab.id;
    btn.setAttribute("role", "tab");
    btn.textContent = tab.label;
    btn.addEventListener("click", () => activateTab(tab.id));
    pmTabs.appendChild(btn);
  });

  activateTab(tabs[0].id);
}

function openProject(templateId, trigger) {
  const tpl = document.getElementById(templateId);
  if (!tpl) return;
  lastTrigger = trigger;
  pmTitle.innerHTML = tpl.dataset.title;
  pmKicker.textContent = tpl.dataset.kicker;
  pmBody.innerHTML = "";
  pmBody.appendChild(tpl.content.cloneNode(true));
  setupModalTabs();
  projectModal.querySelector(".proj-modal-card").scrollTop = 0;
  projectModal.classList.add("open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  pmClose.focus();
}

function closeProject() {
  projectModal.classList.remove("open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastTrigger) lastTrigger.focus();
}

document.querySelectorAll(".js-open-project").forEach((btn) => {
  btn.addEventListener("click", () => openProject(btn.dataset.template, btn));
});
pmClose.addEventListener("click", closeProject);
projectModal.addEventListener("click", (e) => {
  if (e.target === projectModal) closeProject();
});
document.addEventListener("keydown", (e) => {
  if (!projectModal.classList.contains("open")) return;
  if (e.key === "Escape") closeProject();
  if (e.key === "Tab") {
    // keep keyboard focus inside the dialog
    const focusables = projectModal.querySelectorAll("button, a[href]");
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

// ----- Skill proficiency bars + counters -----
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function levelWord(n) {
  if (n >= 85) return "Advanced";
  if (n >= 70) return "Proficient";
  if (n >= 55) return "Intermediate";
  return "Beginner";
}
document.querySelectorAll(".prof-row").forEach((row) => {
  row.querySelector(".prof-level").textContent = levelWord(Number(row.dataset.level));
});

function countUp(el) {
  const target = Number(el.dataset.target);
  if (reduceMotion) { el.textContent = target; return; }
  const duration = 1200;
  const start = performance.now();
  el.textContent = "0";
  function tick(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(target * eased);
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

if ("IntersectionObserver" in window) {
  const animObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const box = entry.target;
        box.classList.add("in-view");
        box.querySelectorAll(".count").forEach(countUp);
        animObserver.unobserve(box);
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".prof-card, .counter-strip").forEach((el) => animObserver.observe(el));
} else {
  document.querySelectorAll(".prof-card").forEach((el) => el.classList.add("in-view"));
}

// ----- Contact form -> WhatsApp -----
const waForm = document.getElementById("waForm");
waForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("waName").value.trim();
  const msg = document.getElementById("waMsg").value.trim();
  const text = encodeURIComponent(`Hi, I'm ${name}.\n\n${msg}`);
  window.open(`https://wa.me/919789530496?text=${text}`, "_blank");
});

// ----- Project category filtering -----
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-feature");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", active);
    });
    projectCards.forEach((card) => {
      const cats = (card.dataset.category || "").split(/\s+/);
      const show = filter === "all" || cats.includes(filter);
      card.classList.toggle("is-hidden", !show);
      if (show && card.classList.contains("reveal")) {
        card.classList.add("in");
      }
    });
  });
});

// ----- Toast & Copy Email -----
const toastEl = document.getElementById("toast");
let toastTimer = null;
function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
}

function copyEmail() {
  const email = "m.tahseinrifath@gmail.com";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(
      () => showToast("Email copied to clipboard!"),
      () => showToast(email)
    );
  } else {
    showToast(email);
  }
}
const copyEmailBtn = document.getElementById("copyEmailBtn");
if (copyEmailBtn) copyEmailBtn.addEventListener("click", copyEmail);

// ----- Command Palette (Ctrl+K) -----
const cmdPalette = document.getElementById("cmdPalette");
const cmdTrigger = document.getElementById("cmdTrigger");
const cmdInput = document.getElementById("cmdInput");
const cmdList = document.getElementById("cmdList");

if (cmdPalette && cmdInput && cmdList) {
  const cmdItems = [
    { label: "AI Business Detective", hint: "Project 03", run: () => openProject("tpl-detective", cmdTrigger) },
    { label: "Digital Lost & Found System", hint: "Project 02", run: () => openProject("tpl-lostfound", cmdTrigger) },
    { label: "Nehru Canteen Management System", hint: "Project 01", run: () => openProject("tpl-canteen", cmdTrigger) },
    { label: "About Me", hint: "Overlay", run: () => aboutOverlay.classList.add("open") },
    { label: "Skills & Proficiency", hint: "Section", run: () => document.getElementById("skills").scrollIntoView({ behavior: "smooth" }) },
    { label: "Developer Terminal (profile.py)", hint: "Interactive", run: () => document.getElementById("terminal").scrollIntoView({ behavior: "smooth" }) },
    { label: "How I Build", hint: "Process", run: () => document.getElementById("workflow").scrollIntoView({ behavior: "smooth" }) },
    { label: "AI & Prompt Engineering", hint: "Section", run: () => document.getElementById("ai-workflow").scrollIntoView({ behavior: "smooth" }) },
    { label: "Featured Projects", hint: "Section", run: () => document.getElementById("projects").scrollIntoView({ behavior: "smooth" }) },
    { label: "Experience & Education", hint: "Section", run: () => document.getElementById("experience").scrollIntoView({ behavior: "smooth" }) },
    { label: "Research & Hackathons", hint: "Section", run: () => document.getElementById("research").scrollIntoView({ behavior: "smooth" }) },
    { label: "Certifications & Achievements", hint: "Section", run: () => document.getElementById("certificates").scrollIntoView({ behavior: "smooth" }) },
    { label: "Roles I'm Targeting", hint: "Section", run: () => document.getElementById("roles").scrollIntoView({ behavior: "smooth" }) },
    { label: "Contact Me", hint: "Section", run: () => document.getElementById("contact").scrollIntoView({ behavior: "smooth" }) },
    { label: "Copy Email Address", hint: "m.tahseinrifath@gmail.com", run: copyEmail },
    { label: "Download Resume (PDF)", hint: "CV", run: () => { const a = document.createElement("a"); a.href = getResumeHref(); a.download = "TAHSEIN_REFATH_M_CV.pdf"; a.click(); } },
    { label: "Manage / Update Resume", hint: "Owner (Ctrl+Shift+R)", run: () => openResumeManager() }
  ];

  let filteredCmds = cmdItems;
  let activeIdx = 0;

  function renderCmds() {
    const q = cmdInput.value.trim().toLowerCase();
    filteredCmds = cmdItems.filter((item) =>
      item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q)
    );
    activeIdx = 0;
    cmdList.innerHTML = "";
    if (!filteredCmds.length) {
      cmdList.innerHTML = '<li class="cmd-empty">No matching sections or actions.</li>';
      return;
    }
    filteredCmds.forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = "cmd-item" + (idx === activeIdx ? " active" : "");
      li.setAttribute("role", "option");
      li.innerHTML = `${item.label}<span>${item.hint}</span>`;
      li.addEventListener("click", () => {
        closeCmd();
        item.run();
      });
      cmdList.appendChild(li);
    });
  }

  function openCmd() {
    cmdInput.value = "";
    renderCmds();
    cmdPalette.classList.add("open");
    cmdPalette.setAttribute("aria-hidden", "false");
    cmdInput.focus();
  }

  function closeCmd() {
    cmdPalette.classList.remove("open");
    cmdPalette.setAttribute("aria-hidden", "true");
  }

  if (cmdTrigger) cmdTrigger.addEventListener("click", openCmd);
  cmdPalette.addEventListener("click", (e) => { if (e.target === cmdPalette) closeCmd(); });
  cmdInput.addEventListener("input", renderCmds);

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      cmdPalette.classList.contains("open") ? closeCmd() : openCmd();
      return;
    }
    if (!cmdPalette.classList.contains("open")) return;
    if (e.key === "Escape") { closeCmd(); return; }
    if (!filteredCmds.length) return;
    const rows = cmdList.querySelectorAll(".cmd-item");
    if (e.key === "ArrowDown") {
      e.preventDefault();
      activeIdx = (activeIdx + 1) % filteredCmds.length;
      rows.forEach((r, idx) => r.classList.toggle("active", idx === activeIdx));
      rows[activeIdx]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      activeIdx = (activeIdx - 1 + filteredCmds.length) % filteredCmds.length;
      rows.forEach((r, idx) => r.classList.toggle("active", idx === activeIdx));
      rows[activeIdx]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      e.preventDefault();
      const chosen = filteredCmds[activeIdx];
      closeCmd();
      if (chosen) chosen.run();
    }
  });
}


// ----- Resume Manager (GitHub Pages Sync via GitHub API) -----
function getResumeHref() {
  const ver = localStorage.getItem("resumeVersion");
  return ver ? `resume.pdf?v=${ver}` : "resume.pdf";
}

function refreshResumeLinks() {
  const href = getResumeHref();
  document.querySelectorAll(".js-resume-link").forEach((a) => {
    a.setAttribute("href", href);
  });
}
refreshResumeLinks();

const resumeModal = document.getElementById("resumeModal");
const rmClose = document.getElementById("rmClose");
const rmForm = document.getElementById("rmForm");
const rmDropzone = document.getElementById("rmDropzone");
const rmFile = document.getElementById("rmFile");
const rmFileLabel = document.getElementById("rmFileLabel");
const rmSettings = document.getElementById("rmSettings");
const rmOwner = document.getElementById("rmOwner");
const rmRepo = document.getElementById("rmRepo");
const rmBranch = document.getElementById("rmBranch");
const rmPath = document.getElementById("rmPath");
const rmToken = document.getElementById("rmToken");
const rmClearToken = document.getElementById("rmClearToken");
const rmStatus = document.getElementById("rmStatus");
const rmSubmit = document.getElementById("rmSubmit");
let selectedResumeFile = null;

function setRmStatus(msg, type = "") {
  if (!rmStatus) return;
  rmStatus.textContent = msg;
  rmStatus.className = "rm-status" + (type ? ` ${type}` : "");
}

function loadRmConfig() {
  try {
    const saved = JSON.parse(localStorage.getItem("rmConfig") || "{}");
    if (saved.owner) rmOwner.value = saved.owner;
    if (saved.repo) rmRepo.value = saved.repo;
    if (saved.branch) rmBranch.value = saved.branch;
    if (saved.path) rmPath.value = saved.path;
    if (saved.token) rmToken.value = saved.token;
    if (!saved.token && rmSettings) rmSettings.open = true;
  } catch (_) {}
}

function openResumeManager() {
  if (!resumeModal) return;
  loadRmConfig();
  setRmStatus("");
  resumeModal.classList.add("open");
  resumeModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeResumeManager() {
  if (!resumeModal) return;
  resumeModal.classList.remove("open");
  resumeModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function pickResumeFile(file) {
  if (!file) return;
  if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
    setRmStatus("Please choose a valid PDF file.", "err");
    return;
  }
  selectedResumeFile = file;
  const kb = Math.max(1, Math.round(file.size / 1024));
  rmFileLabel.innerHTML = `<b>${file.name}</b> (${kb} KB)`;
  setRmStatus("");
}

if (resumeModal) {
  rmClose.addEventListener("click", closeResumeManager);
  resumeModal.addEventListener("click", (e) => { if (e.target === resumeModal) closeResumeManager(); });

  rmDropzone.addEventListener("click", () => rmFile.click());
  rmFile.addEventListener("change", () => pickResumeFile(rmFile.files[0]));
  rmDropzone.addEventListener("dragover", (e) => { e.preventDefault(); rmDropzone.classList.add("dragover"); });
  rmDropzone.addEventListener("dragleave", () => rmDropzone.classList.remove("dragover"));
  rmDropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    rmDropzone.classList.remove("dragover");
    pickResumeFile(e.dataTransfer.files[0]);
  });

  rmClearToken.addEventListener("click", () => {
    rmToken.value = "";
    const saved = JSON.parse(localStorage.getItem("rmConfig") || "{}");
    delete saved.token;
    localStorage.setItem("rmConfig", JSON.stringify(saved));
    setRmStatus("Saved token cleared from this browser.", "ok");
  });

  rmForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!selectedResumeFile) {
      setRmStatus("Please select a PDF file first.", "err");
      return;
    }
    const owner = rmOwner.value.trim();
    const repo = rmRepo.value.trim();
    const branch = rmBranch.value.trim() || "main";
    const path = rmPath.value.trim() || "resume.pdf";
    const token = rmToken.value.trim();
    if (!owner || !repo || !token) {
      if (rmSettings) rmSettings.open = true;
      setRmStatus("Please enter your GitHub repository details and Personal Access Token.", "err");
      return;
    }

    localStorage.setItem("rmConfig", JSON.stringify({ owner, repo, branch, path, token }));
    rmSubmit.disabled = true;
    setRmStatus("Reading PDF...");

    try {
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result).split(",")[1]);
        reader.onerror = () => reject(new Error("Could not read PDF file."));
        reader.readAsDataURL(selectedResumeFile);
      });

      const apiUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${path.split("/").map(encodeURIComponent).join("/")}`;
      const headers = {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json"
      };

      setRmStatus("Checking existing resume on GitHub...");
      let sha = null;
      const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers });
      if (getRes.ok) {
        const existing = await getRes.json();
        sha = existing.sha;
      } else if (getRes.status !== 404) {
        const errData = await getRes.json().catch(() => ({}));
        throw new Error(errData.message || `GitHub error (${getRes.status})`);
      }

      setRmStatus("Uploading new resume to GitHub...");
      const putBody = {
        message: `Update ${path}`,
        content: base64,
        branch
      };
      if (sha) putBody.sha = sha;

      const putRes = await fetch(apiUrl, {
        method: "PUT",
        headers,
        body: JSON.stringify(putBody)
      });

      if (!putRes.ok) {
        const errData = await putRes.json().catch(() => ({}));
        throw new Error(errData.message || `Upload failed (${putRes.status})`);
      }

      localStorage.setItem("resumeVersion", String(Date.now()));
      refreshResumeLinks();
      setRmStatus("Uploaded! GitHub Pages will serve the new resume in ~30–60 seconds.", "ok");
      showToast("Resume updated on GitHub!");
    } catch (err) {
      setRmStatus(err.message || "Upload failed.", "err");
    } finally {
      rmSubmit.disabled = false;
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "r") {
      e.preventDefault();
      resumeModal.classList.contains("open") ? closeResumeManager() : openResumeManager();
    } else if (e.key === "Escape" && resumeModal.classList.contains("open")) {
      closeResumeManager();
    }
  });

  if (window.location.hash === "#manage-resume") {
    openResumeManager();
  }
  window.addEventListener("hashchange", () => {
    if (window.location.hash === "#manage-resume") openResumeManager();
  });
}


// ----- Scroll Progress Bar, Active Nav & Back-to-Top -----
const scrollProgress = document.getElementById("scrollProgress");
const backToTopBtn = document.getElementById("backToTop");
const navSections = [...document.querySelectorAll("section[id]")];
const navLinks = [...document.querySelectorAll("nav a[href^='#']")];

function onScrollUpdate() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollProgress && docHeight > 0) {
    scrollProgress.style.width = Math.min(100, (scrollTop / docHeight) * 100) + "%";
  }
  if (backToTopBtn) {
    backToTopBtn.classList.toggle("show", scrollTop > 480);
  }
  let currentId = "";
  for (const sec of navSections) {
    if (scrollTop >= sec.offsetTop - 140) currentId = sec.id;
  }
  navLinks.forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
  });
}
window.addEventListener("scroll", onScrollUpdate, { passive: true });
onScrollUpdate();

if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ID card uses pure CSS swing animation in its fixed position

// ----- Cursor-Tracking Spotlight on Cards -----
if (!reduceMotion) {
  const spotlightCards = document.querySelectorAll(
    ".project-feature, .tl-card, .achieve-card, .role-card, .prof-card, .research-card, .wf-step"
  );
  spotlightCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });
}

// ----- Interactive Developer Mini-Terminal -----
const termTabs = document.querySelectorAll(".term-tab");
const termPanels = document.querySelectorAll(".term-code");
termTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.term;
    termTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", active);
    });
    termPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.termPanel === target);
    });
  });
});


// ----- Theme Switcher (Obsidian Gold <-> Warm Ivory) -----
const themeToggle = document.getElementById("themeToggle");
function applyTheme(mode) {
  const isLight = mode === "light";
  document.documentElement.classList.toggle("light", isLight);
  if (themeToggle) {
    themeToggle.innerHTML = isLight ? "&#9790;" : "&#9728;";
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  }
}
applyTheme(localStorage.getItem("portfolioTheme") || "dark");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.classList.contains("light") ? "dark" : "light";
    localStorage.setItem("portfolioTheme", next);
    applyTheme(next);
  });
}

// ----- Interactive Status Badge Popover -----
const statusBadgeBtn = document.getElementById("statusBadgeBtn");
const statusPopover = document.getElementById("statusPopover");
if (statusBadgeBtn && statusPopover) {
  function closeStatusPopover() {
    statusPopover.classList.remove("open");
    statusPopover.setAttribute("aria-hidden", "true");
    statusBadgeBtn.setAttribute("aria-expanded", "false");
  }
  statusBadgeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = statusPopover.classList.toggle("open");
    statusPopover.setAttribute("aria-hidden", String(!isOpen));
    statusBadgeBtn.setAttribute("aria-expanded", String(isOpen));
  });
  document.addEventListener("click", (e) => {
    if (!statusPopover.contains(e.target) && e.target !== statusBadgeBtn) {
      closeStatusPopover();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeStatusPopover();
  });
  statusPopover.querySelectorAll(".js-copy-email").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyEmail();
      closeStatusPopover();
    });
  });
}

// ----- Rotating Hero Role Ticker -----
const roleTickerEl = document.getElementById("roleTicker");
if (roleTickerEl && !reduceMotion) {
  const roles = ["Python Developer", "Data Analyst", "Data Visualization Specialist", "Web Developer"];
  let rIdx = 0;
  let charIdx = roles[0].length;
  let deleting = true;

  function tickRole() {
    const word = roles[rIdx];
    if (deleting) {
      charIdx--;
      roleTickerEl.textContent = word.slice(0, charIdx);
      if (charIdx <= 0) {
        deleting = false;
        rIdx = (rIdx + 1) % roles.length;
        setTimeout(tickRole, 320);
        return;
      }
      setTimeout(tickRole, 45);
    } else {
      charIdx++;
      roleTickerEl.textContent = word.slice(0, charIdx);
      if (charIdx >= word.length) {
        deleting = true;
        setTimeout(tickRole, 1800);
        return;
      }
      setTimeout(tickRole, 75);
    }
  }
  setTimeout(tickRole, 2200);
}

// ----- Magnetic Buttons -----
if (!reduceMotion) {
  document.querySelectorAll(".hero-actions .btn-solid, .hero-actions .btn-outline, .project-actions .btn-solid").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

// ----- Skill Radar Hover Readout -----
const radarReadout = document.getElementById("radarReadout");
if (radarReadout) {
  document.querySelectorAll(".radar-dot").forEach((dot) => {
    const update = () => {
      radarReadout.innerHTML = `${dot.dataset.label} &mdash; <b>${dot.dataset.score}</b>`;
    };
    dot.addEventListener("mouseenter", update);
    dot.addEventListener("focus", update);
  });
}

// ----- Mini AI Business Detective Trend Readout -----
const mdReadout = document.getElementById("mdReadout");
if (mdReadout) {
  document.querySelectorAll(".md-pt").forEach((pt) => {
    const update = () => { mdReadout.innerHTML = pt.dataset.info; };
    pt.addEventListener("mouseenter", update);
    pt.addEventListener("focus", update);
  });
}
