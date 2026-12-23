# Tahsein Rifath M — Developer & Data Analyst Portfolio

Personal portfolio website showcasing my work across **Python/Flask full-stack web development**, **Data Analytics & Visualization**, and **AI-assisted engineering**.

**Live Site:** https://tahseinrefath.github.io/TAHSEIN-RIFATH-.M-Portfolio/

---

## Features

- **Bottom-to-Top Welcome Curtain:** Animated intro screen with typing URL effect and click-to-skip.
- **Responsive Design:** Adapts cleanly across desktops, laptops, tablets, and mobile phones.
- **Skills & Capability Radar:** Visual skill badges, animated proficiency bars, Data Analytics & BI highlights (MS Excel, Power BI, Tableau, Pandas), and an interactive 5-axis SVG **Capability Radar**.
- **Featured Projects with Category Filters & Tabbed Modals:**
  1. **Nehru Canteen Management System** *(1st Place · Celestra '26 Software Expo)* — Online food ordering, digital tokens, live tracking, and staff reporting (`Python`, `Flask`, `MySQL`).
  2. **Digital Lost & Found System** — Centralized reporting with a 5-factor weighted matching engine and 13-language support (`Python`, `Flask`, `MySQL`, `Jinja2`).
  3. **AI Business Detective** — Multi-format sales ingestion, automated data cleaning, Plotly dashboards, Robust Z-Score + Isolation Forest anomaly detection, and plain-English explanations (`Python`, `Flask`, `Pandas`, `Scikit-learn`, `Plotly`).
- **Process, AI & Research Sections:** Highlights my 4-step engineering workflow (**How I Build**), **Human-Led, AI-Accelerated** workflow (`Claude`, `ChatGPT`, `Gemini`, `Antigravity`), **Research & Hackathons**, **Experience & Education**, and **Certifications**.
- **`Ctrl + K` Command Palette:** Keyboard-navigable quick-jump menu for sections, project modals, email copy, and CV download.
- **Built-in Resume Manager (`Ctrl + Shift + R` or `#manage-resume`):** Owner-only modal using the GitHub Contents API to upload and replace `resume.pdf` directly from the browser.
- **Direct Contact:** One-click email copy with toast feedback and a direct WhatsApp message form.

---

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Hosting:** GitHub Pages (`.github/workflows/static.yml`)

---

## Project Structure

```text
├── .github/workflows/   # GitHub Pages deployment workflow
├── images/              # Profile photo, skill icons, and project previews
├── index.html           # Page structure and project modal templates
├── style.css            # Obsidian & warm-gold theme, animations, responsive layout
├── script.js            # Filtering, modal tabs, radar readout, Ctrl+K palette, Resume Manager
├── resume.pdf           # Latest CV served by all Download Resume buttons
└── README.md
```

---

## Run Locally

Since this is a static site, you can preview it with any local HTTP server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

---

## Contact

- **Email:** m.tahseinrifath@gmail.com
- **LinkedIn:** https://linkedin.com/in/tahsein-refath-m
- **GitHub:** https://github.com/tahseinrefath
