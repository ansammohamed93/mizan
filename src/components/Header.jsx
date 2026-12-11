import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { useTheme } from "../hooks/useTheme.jsx";
import { useScrolled } from "../hooks/useScrolled.js";
import { site } from "../content/site.js";

export default function Header() {
  const { t, toggle, lang } = useLang();
  const { isDark, toggle: toggleTheme } = useTheme();
  const scrolled = useScrolled(30);
  const { pathname } = useLocation();
  const solid = scrolled || pathname !== "/";
  const [open, setOpen] = useState(false);

  const links = [
    ["/", t.nav.home],
    ["/practice", t.nav.practice],
    ["/firm", t.nav.firm],
    ["/reviews", t.nav.reviews],
    ["/contact", t.nav.contact],
  ];

  return (
    <header className={`hd ${solid ? "is-solid" : ""} ${open ? "is-open" : ""}`}>
      <div className="hd__bar">
        <Link className="hd__brand" to="/" onClick={() => setOpen(false)}>
          <span className="hd__mark" aria-hidden="true">
            <svg viewBox="0 0 26 26" width="26" height="26" aria-hidden="true">
              <rect width="26" height="26" rx="4" fill="currentColor" />
              <g fill="none" stroke="#fff8f6" strokeWidth="1.4" strokeLinecap="round">
                <path d="M13 6.2v13.2M9.4 19.4h7.2M6.6 9.4h12.8" />
                <path d="M4.6 9.4 6.9 15h-4.6zM21.4 9.4 23.7 15h-4.6z" />
              </g>
            </svg>
          </span>
          <span className="hd__name">{lang === "ar" ? site.brandAr : site.brand}</span>
        </Link>

        <nav className="hd__nav" aria-label={t.nav.home}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="hd__tools">
          <button className="hd__icon" onClick={toggle} aria-label={t.ui.lang}>{t.ui.lang}</button>
          <button className="hd__icon hd__icon--theme" onClick={toggleTheme} aria-label={t.ui.theme}>
            {isDark ? "☾" : "☀"}
          </button>
          <Link className="btn btn--seal btn--sm hd__book" to="/contact">{t.ui.consult}</Link>
          <button className="hd__burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={t.ui.menu}>
            <i /><i />
          </button>
        </div>
      </div>
      <div className="hd__panel">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}>{label}</NavLink>
        ))}
      </div>
    </header>
  );
}
