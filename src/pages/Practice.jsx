import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Practice() {
  const { t } = useLang();
  usePageTitle(t.nav.practice);
  return (
    <main id="main" className="page">
      <div className="wrap">
        <header className="page__head">
          <p className="page__label">{t.practice.eyebrow}</p>
          <h1>{t.practice.title}</h1>
          <p className="page__lead">{t.practice.subtitle}</p>
        </header>
        <ul className="areas">
          {t.practice.items.map((item) => (
            <li key={item.id}>
              <Link to={`/practice/${item.slug}`} className="area">
                <span className="area__name">{item.title}</span>
                <span className="area__text">{item.text}</span>
                <span className="area__tags">{item.tags.join(" · ")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
