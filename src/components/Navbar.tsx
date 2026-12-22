import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { siteConfig } from "../data/siteConfig";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const brand = siteConfig.displayName.trim() || "C3RTIFIED T3CH";

  return (
    <header className="nav-wrap">
      <nav className="nav container" aria-label="Main navigation">
        <Link className="brand" to="/" onClick={close}>
          {brand}<span>.</span>
        </Link>
        <button
          className="menu-toggle"
          onClick={() => setOpen((current) => !current)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="primary-navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
        <div id="primary-navigation" className={`nav-links ${open ? "is-open" : ""}`}>
          <a href="/#work" onClick={close}>Work</a>
          <a href="/#capabilities" onClick={close}>Capabilities</a>
          <a href="/#about" onClick={close}>About</a>
          <a className="nav-contact" href="/#contact" onClick={close}>
            Let's talk <ArrowUpRight size={14} />
          </a>
        </div>
      </nav>
    </header>
  );
}
