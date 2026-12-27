import { useEffect, useState } from "react";
import { NAV_LINKS, SITE } from "../data/portfolioData";

export default function Navbar({ activeSection, onOpenAbout, onOpenCmd }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      let h = now.getHours();
      const m = now.getMinutes().toString().padStart(2, "0");
      const ampm = h >= 12 ? "PM" : "AM";
      h = h % 12 || 12;
      setClock(`${h}:${m} ${ampm}`);
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const handleLinkClick = (e, link) => {
    setMenuOpen(false);
    if (link.isAbout) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      onOpenAbout();
    }
  };

  return (
    <header id="mainHeader">
      <nav>
        <div className="brand">
          <span className="brand-mark">T</span> {SITE.brand}
        </div>
        <ul id="menu" className={menuOpen ? "show" : ""}>
          {NAV_LINKS.map((link) => {
            const isActive = `#${activeSection}` === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={isActive ? "active" : ""}
                  onClick={(e) => handleLinkClick(e, link)}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          id="cmdTrigger"
          className="cmd-trigger"
          aria-label="Open quick navigation"
          onClick={onOpenCmd}
        >
          <span>Quick Jump</span>
          <kbd>Ctrl K</kbd>
        </button>
        <div className="clock" id="clock">{clock}</div>
        <button
          id="menuBtn"
          type="button"
          aria-label="open navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          &#9776;
        </button>
      </nav>
    </header>
  );
}
