"use client";

import { useState, useEffect, useCallback } from "react";

interface NavProps {
  active: string;
}

export default function Nav({ active }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleLinkClick = useCallback(() => {
    setMenuOpen(false);
  }, []);

  const links: [string, string][] = [
    ["home", "Home"],
    ["about", "About"],
    ["work", "Work"],
    ["experience", "Experience"],
    ["contact", "Contact"],
  ];

  return (
    <>
      <nav className={`nav ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "is-open" : ""}`}>
        <a href="#home" className="nav-mark">
          <span className="dot" />
          <span>ALI ASGHAR — KHI</span>
        </a>
        <div className="nav-links">
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "is-active" : ""}
            >
              {label}
            </a>
          ))}
        </div>
        <a href="#contact" className="nav-cta">
          <span className="pulse" />
          <span className="cta-text">Available for work</span>
        </a>
        <button
          className={`nav-burger ${menuOpen ? "is-open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile fullscreen overlay */}
      <div className={`nav-overlay ${menuOpen ? "is-open" : ""}`}>
        <div className="nav-overlay-links">
          {links.map(([id, label], i) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-overlay-link ${active === id ? "is-active" : ""}`}
              style={{ transitionDelay: menuOpen ? `${0.05 + i * 0.06}s` : "0s" }}
              onClick={handleLinkClick}
            >
              <span className="nav-overlay-num">0{i + 1}</span>
              <span className="nav-overlay-label">{label}</span>
            </a>
          ))}
        </div>
        <div className="nav-overlay-footer">
          <a href="mailto:aasghar5445@gmail.com">aasghar5445@gmail.com</a>
          <a href="https://linkedin.com/in/asghar110" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/aasghar110" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </>
  );
}
