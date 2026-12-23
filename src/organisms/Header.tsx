import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import yetiLogo from "../assets/yeti_150x150.webp";
import "./Header.css";

const links = [
  { link: "/about", label: "About" },
  { link: "/blog", label: "Blog" },
  { link: "/projects", label: "Projects" },
];

export function HeaderSimple() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const contactActive = location.pathname === "/contact";

  return (
    <header className="header">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="header-inner container">
        <Link to="/" className="header-brand" aria-label="Harrison Oest home" onClick={() => setMenuOpen(false)}>
          <img src={yetiLogo} alt="" width="24" height="24" loading="eager" decoding="async" />
          <span className="header-brand-text">harrison@dev<span className="tilde">:~$</span></span>
        </Link>

        <button
          className="header-burger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? "[close]" : "[menu]"}
        </button>

        <nav id="main-nav" className={`header-nav ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
          {links.map((link) => {
            const isActive =
              link.link === "/about"
                ? location.pathname === "/" || location.pathname === "/about"
                : location.pathname === link.link;
            return (
              <Link
                key={link.label}
                to={link.link}
                className="header-link"
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                <span className="bracket">[</span>
                {link.label.toLowerCase()}
                <span className="bracket">]</span>
              </Link>
            );
          })}
          <Link
            to="/contact"
            className="header-link header-cta"
            aria-current={contactActive ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            [contact ↗]
          </Link>
        </nav>
      </div>
    </header>
  );
}
