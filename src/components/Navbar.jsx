import { useState } from "react";
import { BUSINESS_INFO, NAV_ITEMS, buildWaUrl } from "../data/services";
import { BrandLogo } from "./BrandLogo";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#beranda" className="brand-link">
          <BrandLogo variant="light" />
          <span className="brand-name">{BUSINESS_INFO.name}</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label="Buka menu navigasi"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="primary-nav"
          className={`primary-nav ${open ? "is-open" : ""}`}
          aria-label="Navigasi utama"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={buildWaUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
            onClick={() => setOpen(false)}
          >
            Chat WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}