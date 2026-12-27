import { useEffect, useRef, useState } from "react";

const TARGET_TYPES = [
  { kind: "gem", icon: "◆", label: "Data", pts: 10, cls: "t-teal" },
  { kind: "bug", icon: "🐞", label: "Bug", pts: 20, cls: "t-coral" },
  { kind: "star", icon: "★", label: "Insight", pts: 35, cls: "t-amber" }
];

export default function MiniGame() {
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [highScore, setHighScore] = useState(() => Number(localStorage.getItem("portfolioGameHi") || 0));
  const [targets, setTargets] = useState([]);
  const nextId = useRef(1);

  useEffect(() => {
    if (!playing) return;

    const timerId = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setPlaying(false);
          setFinished(true);
          setTargets([]);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    const spawnId = setInterval(() => {
      const pick = TARGET_TYPES[Math.floor(Math.random() * TARGET_TYPES.length)];
      const id = nextId.current++;
      const x = 10 + Math.random() * 78;
      const y = 14 + Math.random() * 70;
      setTargets((prev) => [...prev.slice(-5), { id, x, y, ...pick }]);

      setTimeout(() => {
        setTargets((prev) => prev.filter((item) => item.id !== id));
      }, 1750);
    }, 580);

    return () => {
      clearInterval(timerId);
      clearInterval(spawnId);
    };
  }, [playing]);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem("portfolioGameHi", String(score));
    }
  }, [score, highScore]);

  const startGame = () => {
    setScore(0);
    setCombo(0);
    setTimeLeft(20);
    setFinished(false);
    setTargets([]);
    setPlaying(true);
  };

  const hitTarget = (target) => {
    setTargets((prev) => prev.filter((item) => item.id !== target.id));
    setCombo((c) => {
      const nextCombo = c + 1;
      const mult = nextCombo >= 6 ? 3 : nextCombo >= 3 ? 2 : 1;
      setScore((s) => s + target.pts * mult);
      return nextCombo;
    });
  };

  return (
    <section id="arcade" className="arcade-section">
      <p className="eyebrow">— Interactive Break —</p>
      <h2 className="showcase-title">Bug Squash &amp; Data Hunter</h2>
      <p className="section-lead">
        Take a 20-second break: squash bugs, collect data gems, and build combos.
      </p>

      <div className="arcade-card">
        <div className="arcade-hud">
          <div className="hud-stat">
            <span>Score</span>
            <strong>{score}</strong>
          </div>
          <div className="hud-stat">
            <span>Combo</span>
            <strong>{combo >= 6 ? "x3" : combo >= 3 ? "x2" : "x1"}</strong>
          </div>
          <div className="hud-stat">
            <span>Time</span>
            <strong>{timeLeft}s</strong>
          </div>
          <div className="hud-stat">
            <span>Best</span>
            <strong>{highScore}</strong>
          </div>
        </div>

        <div className="arcade-arena" role="application" aria-label="Bug Squash and Data Hunter mini game">
          {!playing && !finished && (
            <div className="arcade-overlay">
              <p>Click or tap incoming <b>🐞 Bugs (+20)</b>, <b>◆ Data (+10)</b>, and <b>★ Insights (+35)</b>!</p>
              <button type="button" className="btn-solid" onClick={startGame}>
                Start 20s Challenge
              </button>
            </div>
          )}

          {finished && (
            <div className="arcade-overlay">
              <p className="arcade-result">
                {score >= 150
                  ? `Lightning reflexes! Final Score: ${score}`
                  : `Nice run! Final Score: ${score}`}
              </p>
              <div className="arcade-end-actions">
                <button type="button" className="btn-solid" onClick={startGame}>
                  Play Again
                </button>
                <a href="#projects" className="btn-outline">
                  Explore Projects &darr;
                </a>
              </div>
            </div>
          )}

          {playing &&
            targets.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`arcade-target ${t.cls}`}
                style={{ left: `${t.x}%`, top: `${t.y}%` }}
                onClick={() => hitTarget(t)}
                aria-label={`${t.label} +${t.pts}`}
              >
                <span>{t.icon}</span>
              </button>
            ))}
        </div>
      </div>
    </section>
  );
}
