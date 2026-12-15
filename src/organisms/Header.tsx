import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import yetiLogo from "../assets/yeti_150x150.webp";
import "./Header.css";

const links = [
  { link: "/about", label: "About" },
  { link: "/blog", label: "Blog" },
  { link: "/projects", label: "Projects" },
  { link: "/resume", label: "Resume" },
  { link: "/contact", label: "Contact" },
];

export function HeaderSimple() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="header-inner">
        <div className="header-brand">
          <a href="/" aria-label="Harrison Oest home">
            <img src={yetiLogo} alt="" width="40" height="40" style={{ borderRadius: '4px' }} loading="eager" decoding="async" />
          </a>
          <h2 className="header-title">
            <a href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Harrison Oest</a>
          </h2>
        </div>
        
        <button 
          className={`header-burger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav id="main-nav" className={`header-nav ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          {links.map((link) => {
            const isActive = location.pathname === link.link;
            return (
              <NavLink
                key={link.label}
                to={link.link}
                className="header-link"
                data-active={isActive || undefined}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </header>
  );
}