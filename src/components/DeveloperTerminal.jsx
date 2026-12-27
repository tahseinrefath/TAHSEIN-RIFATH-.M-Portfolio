import { useState } from "react";
import { RADAR_POINTS } from "../data/portfolioData";

export default function DeveloperTerminal() {
  const [activeTab, setActiveTab] = useState("profile");
  const [radarInfo, setRadarInfo] = useState(RADAR_POINTS[0]);

  return (
    <section id="terminal" className="term-section reveal">
      <div className="term-window">
        <div className="term-bar">
          <div className="term-dots" aria-hidden="true">
            <span /><span /><span />
          </div>
          <div className="term-tabs" role="tablist" aria-label="Developer profile files">
            {[
              { id: "profile", label: "profile.py" },
              { id: "stack", label: "stack.json" },
              { id: "goals", label: "goals.txt" }
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                className={`term-tab ${activeTab === t.id ? "active" : ""}`}
                role="tab"
                aria-selected={activeTab === t.id}
                onClick={() => setActiveTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <span className="term-status"><i className="dot" /> Ready to join</span>
        </div>

        <div className="term-body">
          <pre className={`term-code ${activeTab === "profile" ? "active" : ""}`}>
            <code>
              <span className="tk">class</span> <span className="tc">Developer</span>:{"\n"}
              {"    "}name = <span className="ts">"Tahsein Refath M"</span>{"\n"}
              {"    "}degree = <span className="ts">"B.Sc. Computer Science with Data Science (2026)"</span>{"\n"}
              {"    "}location = <span className="ts">"Thanjavur, India → Open to Bengaluru"</span>{"\n"}
              {"    "}availability = <span className="ts">"Immediate Joiner"</span>{"\n"}
              {"    "}highlights = [{"\n"}
              {"        "}<span className="ts">"1st Place · Celestra '26 Software Expo"</span>,{"\n"}
              {"        "}<span className="ts">"3 Full-Stack Python/Flask Applications"</span>,{"\n"}
              {"        "}<span className="ts">"2 Co-authored ML Research Papers"</span>,{"\n"}
              {"    "}]
            </code>
          </pre>

          <pre className={`term-code ${activeTab === "stack" ? "active" : ""}`}>
            <code>
              {"{\n"}
              {"  "}<span className="tk">"backend"</span>: [<span className="ts">"Python"</span>, <span className="ts">"Flask"</span>, <span className="ts">"SQL"</span>, <span className="ts">"MySQL"</span>, <span className="ts">"SQLite"</span>],{"\n"}
              {"  "}<span className="tk">"data_ai"</span>: [<span className="ts">"Pandas"</span>, <span className="ts">"NumPy"</span>, <span className="ts">"Scikit-learn"</span>, <span className="ts">"Plotly"</span>, <span className="ts">"Power BI"</span>, <span className="ts">"Tableau"</span>, <span className="ts">"R"</span>],{"\n"}
              {"  "}<span className="tk">"frontend"</span>: [<span className="ts">"HTML5"</span>, <span className="ts">"CSS3"</span>, <span className="ts">"JavaScript"</span>, <span className="ts">"React.js"</span>, <span className="ts">"Jinja2"</span>],{"\n"}
              {"  "}<span className="tk">"learning"</span>: [<span className="ts">"Node.js"</span>, <span className="ts">"MongoDB"</span>]{"\n"}
              {"}"}
            </code>
          </pre>

          <pre className={`term-code ${activeTab === "goals" ? "active" : ""}`}>
            <code>
              <span className="tc"># Target Roles</span>{"\n"}
              - Python Developer{"\n"}
              - Software / Web Application Developer{"\n"}
              - Data Analyst{"\n\n"}
              <span className="tc"># What I Bring</span>{"\n"}
              Clean backend architecture, data-cleaning rigor, and a habit of turning{"\n"}
              everyday campus or business bottlenecks into working, tested software.
            </code>
          </pre>
        </div>

        <div className="radar-card reveal">
          <div className="radar-info">
            <span className="radar-tag">Data Science Signature</span>
            <h4>Capability Radar</h4>
            <p>Hover any point to inspect proficiency across my five core engineering &amp; analytics pillars.</p>
            <div id="radarReadout" className="radar-readout">
              {radarInfo.label} &mdash; <b>{radarInfo.score}</b>
            </div>
          </div>
          <div className="radar-wrap">
            <svg className="radar-svg" viewBox="0 0 260 240" aria-label="Skill capability radar chart">
              <polygon className="radar-ring" points="130,30 215,92 183,192 77,192 45,92" />
              <polygon className="radar-ring" points="130,60 186,101 165,167 95,167 74,101" />
              <polygon className="radar-ring" points="130,90 158,110 147,143 113,143 102,110" />
              <line className="radar-axis" x1="130" y1="120" x2="130" y2="30" />
              <line className="radar-axis" x1="130" y1="120" x2="215" y2="92" />
              <line className="radar-axis" x1="130" y1="120" x2="183" y2="192" />
              <line className="radar-axis" x1="130" y1="120" x2="77" y2="192" />
              <line className="radar-axis" x1="130" y1="120" x2="45" y2="92" />
              <polygon className="radar-poly" points="130,39 198,98 171,176 89,176 62,98" />
              {RADAR_POINTS.map((pt) => (
                <circle
                  key={pt.label}
                  className="radar-dot"
                  cx={pt.cx}
                  cy={pt.cy}
                  r="5"
                  tabIndex={0}
                  onMouseEnter={() => setRadarInfo(pt)}
                  onFocus={() => setRadarInfo(pt)}
                />
              ))}
              <text x="130" y="18" textAnchor="middle">Backend</text>
              <text x="228" y="95" textAnchor="start">Data</text>
              <text x="192" y="212" textAnchor="middle">Frontend</text>
              <text x="68" y="212" textAnchor="middle">SQL</text>
              <text x="32" y="95" textAnchor="end">Tools</text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
