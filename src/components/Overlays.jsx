import { useEffect, useMemo, useRef, useState } from "react";
import { SITE } from "../data/portfolioData";

export function AboutModal({ open, onClose, resumeHref }) {
  if (!open) return null;
  return (
    <div
      id="aboutOverlay"
      className="about-overlay open"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="about-card">
        <button id="aboutBackBtn" type="button" className="back-btn" onClick={onClose}>
          &#8592; Back
        </button>
        <h2>About Myself</h2>
        <div className="about-text">
          <p>
            My name is Tahsein Refath M, and I recently completed my Bachelor of
            Science in Computer Science with Data Science. Somewhere between my
            first &ldquo;Hello World&rdquo; and my final semester project, programming stopped
            being coursework and became something I actually enjoy doing.
          </p>
          <p>
            I&apos;ve worked with Python, MySQL, HTML, CSS, JavaScript, Excel and
            Tableau — and I like putting them together to build things people can
            actually use. My final year project, the Nehru Canteen Management
            System, let me take a real campus problem (long food queues) and solve
            it with a working web app: online ordering, digital tokens, and live
            order tracking.
          </p>
          <p>
            I also completed a short internship in R Programming with Data
            Science, where I got hands-on with data cleaning, visualization and
            statistical analysis using dplyr, ggplot2 and tidyr.
          </p>
          <p>
            I&apos;m a quick learner and I like being handed a problem I don&apos;t
            immediately know how to solve — that&apos;s usually where I learn the most.
            As a fresher, I&apos;m looking for a team where I can keep building that
            way: taking on real problems, learning from people ahead of me, and
            contributing wherever I can.
          </p>
        </div>
        <a href={resumeHref} download={SITE.resumeDownloadName} className="btn-solid js-resume-link">
          &#8681; Download Resume
        </a>
      </div>
    </div>
  );
}

export function CommandPalette({ open, onClose, actions }) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return actions.filter(
      (item) => item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  if (!open) return null;

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      onClose();
    } else if (e.key === "ArrowDown" && filtered.length) {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % filtered.length);
    } else if (e.key === "ArrowUp" && filtered.length) {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter" && filtered[activeIdx]) {
      e.preventDefault();
      onClose();
      filtered[activeIdx].run();
    }
  };

  return (
    <div
      id="cmdPalette"
      className="cmd-overlay open"
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation"
      aria-hidden="false"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="cmd-card" onKeyDown={handleKeyDown}>
        <div className="cmd-head">
          <span className="cmd-icon" aria-hidden="true">&#128269;</span>
          <input
            ref={inputRef}
            type="text"
            id="cmdInput"
            placeholder="Jump to section, project, or action..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            autoComplete="off"
          />
          <kbd>ESC</kbd>
        </div>
        <ul id="cmdList" className="cmd-list" role="listbox">
          {!filtered.length ? (
            <li className="cmd-empty">No matching sections or actions.</li>
          ) : (
            filtered.map((item, idx) => (
              <li
                key={item.label}
                className={`cmd-item ${idx === activeIdx ? "active" : ""}`}
                role="option"
                aria-selected={idx === activeIdx}
                onClick={() => {
                  onClose();
                  item.run();
                }}
              >
                {item.label}
                <span>{item.hint}</span>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export function ResumeManagerModal({ open, onClose, onUploaded, showToast }) {
  const [owner, setOwner] = useState(SITE.githubOwner);
  const [repo, setRepo] = useState(SITE.githubRepo);
  const [branch, setBranch] = useState("main");
  const [path, setPath] = useState("public/resume.pdf");
  const [token, setToken] = useState("");
  const [file, setFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [status, setStatus] = useState({ msg: "", type: "" });
  const [busy, setBusy] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add("modal-open");
    try {
      const saved = JSON.parse(localStorage.getItem("rmConfig") || "{}");
      if (saved.owner) setOwner(saved.owner);
      if (saved.repo) setRepo(saved.repo);
      if (saved.branch) setBranch(saved.branch);
      if (saved.path) setPath(saved.path);
      if (saved.token) setToken(saved.token);
    } catch (_) {}
    setStatus({ msg: "", type: "" });
    return () => document.body.classList.remove("modal-open");
  }, [open]);

  if (!open) return null;

  const pickFile = (picked) => {
    if (!picked) return;
    if (picked.type !== "application/pdf" && !picked.name.toLowerCase().endsWith(".pdf")) {
      setStatus({ msg: "Please choose a valid PDF file.", type: "err" });
      return;
    }
    setFile(picked);
    setStatus({ msg: "", type: "" });
  };

  const clearToken = () => {
    setToken("");
    try {
      const saved = JSON.parse(localStorage.getItem("rmConfig") || "{}");
      delete saved.token;
      localStorage.setItem("rmConfig", JSON.stringify(saved));
    } catch (_) {}
    setStatus({ msg: "Saved token cleared from this browser.", type: "ok" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setStatus({ msg: "Please select a PDF file first.", type: "err" });
      return;
    }
    if (!owner.trim() || !repo.trim() || !token.trim()) {
      setStatus({ msg: "Please enter your GitHub repository details and Personal Access Token.", type: "err" });
      return;
    }

    localStorage.setItem(
      "rmConfig",
      JSON.stringify({ owner: owner.trim(), repo: repo.trim(), branch: branch.trim() || "main", path: path.trim() || "public/resume.pdf", token: token.trim() })
    );
    setBusy(true);
    setStatus({ msg: "Reading PDF...", type: "" });

    try {
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result).split(",")[1]);
        reader.onerror = () => reject(new Error("Could not read PDF file."));
        reader.readAsDataURL(file);
      });

      const cleanPath = (path.trim() || "public/resume.pdf").split("/").map(encodeURIComponent).join("/");
      const apiUrl = `https://api.github.com/repos/${encodeURIComponent(owner.trim())}/${encodeURIComponent(repo.trim())}/contents/${cleanPath}`;
      const headers = {
        Authorization: `Bearer ${token.trim()}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json"
      };

      setStatus({ msg: "Checking existing resume on GitHub...", type: "" });
      let sha = null;
      const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch.trim() || "main")}`, { headers });
      if (getRes.ok) {
        const existing = await getRes.json();
        sha = existing.sha;
      } else if (getRes.status !== 404) {
        const errData = await getRes.json().catch(() => ({}));
        throw new Error(errData.message || `GitHub error (${getRes.status})`);
      }

      setStatus({ msg: "Uploading new resume to GitHub...", type: "" });
      const putBody = {
        message: `Update ${path.trim() || "public/resume.pdf"}`,
        content: base64,
        branch: branch.trim() || "main"
      };
      if (sha) putBody.sha = sha;

      const putRes = await fetch(apiUrl, { method: "PUT", headers, body: JSON.stringify(putBody) });
      if (!putRes.ok) {
        const errData = await putRes.json().catch(() => ({}));
        throw new Error(errData.message || `Upload failed (${putRes.status})`);
      }

      onUploaded();
      setStatus({ msg: "Uploaded! GitHub Actions will rebuild & serve the new resume in ~60 seconds.", type: "ok" });
      showToast("Resume updated on GitHub!");
    } catch (err) {
      setStatus({ msg: err.message || "Upload failed.", type: "err" });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      id="resumeModal"
      className="proj-modal open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rmTitle"
      aria-hidden="false"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="proj-modal-card rm-card">
        <div className="pm-top">
          <div>
            <p className="pm-kicker">Owner Tool &middot; GitHub Pages Sync</p>
            <h3 id="rmTitle">Manage Resume</h3>
          </div>
          <button type="button" className="pm-close" aria-label="Close resume manager" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="pm-body">
          <p className="rm-intro">
            Upload a new PDF to replace <code>public/resume.pdf</code> directly in your GitHub repository. Once deployed, every <b>Download Resume</b> button serves the latest file.
          </p>
          <form className="rm-form" onSubmit={handleSubmit}>
            <div
              className={`rm-dropzone ${dragOver ? "dragover" : ""}`}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                pickFile(e.dataTransfer.files[0]);
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf,.pdf"
                hidden
                onChange={(e) => pickFile(e.target.files[0])}
              />
              <div className="rm-drop-icon" aria-hidden="true">&#128196;</div>
              <p>
                {file ? (
                  <><b>{file.name}</b> ({Math.max(1, Math.round(file.size / 1024))} KB)</>
                ) : (
                  <><b>Choose a PDF</b> or drag &amp; drop it here</>
                )}
              </p>
              <small>PDF only &middot; Replaces <code>public/resume.pdf</code></small>
            </div>

            <details className="rm-settings" open={!token}>
              <summary>GitHub Repository Settings</summary>
              <div className="rm-grid">
                <label>GitHub Username
                  <input type="text" value={owner} onChange={(e) => setOwner(e.target.value)} required />
                </label>
                <label>Repository Name
                  <input type="text" value={repo} onChange={(e) => setRepo(e.target.value)} required />
                </label>
                <label>Branch
                  <input type="text" value={branch} onChange={(e) => setBranch(e.target.value)} required />
                </label>
                <label>File Path
                  <input type="text" value={path} onChange={(e) => setPath(e.target.value)} required />
                </label>
              </div>
              <label className="rm-token-label">GitHub Personal Access Token (Contents: Read &amp; Write)
                <input
                  type="password"
                  placeholder="github_pat_..."
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  autoComplete="off"
                  required
                />
              </label>
              <p className="rm-note">
                Saved only in your browser&apos;s local storage.{" "}
                <button type="button" className="rm-link-btn" onClick={clearToken}>Clear saved token</button>
              </p>
            </details>

            <p className={`rm-status ${status.type}`} role="status" aria-live="polite">{status.msg}</p>

            <div className="rm-actions">
              <button type="submit" className="btn-solid" disabled={busy}>
                {busy ? "Uploading..." : "Upload & Replace Resume"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
