
import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Education", "#education"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="navbar" id="navbar">

      <a className="navbar-logo" href="#home">
        SAKIB<span>.</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      <nav
        className={`navbar-links ${menuOpen ? "active" : ""}`}
        aria-label="Main navigation"
      >
        {links.map(([label, href]) => (
          <a
            className="nav-link"
            href={href}
            key={href}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>

    </header>
  );
}
