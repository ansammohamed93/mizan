import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function About() {
  const { t } = useLang();
  usePageTitle(t.nav.about);
  return (
    <main id="main" className="page">
      <div className="wrap narrow">
        <header className="page__head">
          <p className="page__label">{t.about.eyebrow}</p>
          <h1>{t.about.title}</h1>
        </header>
        <p className="prose">{t.about.text}</p>
        <Link to="/contact" className="btn">{t.common.consult}</Link>
      </div>
    </main>
  );
}
