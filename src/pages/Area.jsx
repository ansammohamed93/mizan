import { Link, useParams } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Area() {
  const { t } = useLang();
  const { id } = useParams();
  const item = t.practice.items.find((p) => p.slug === id) || t.practice.items[0];
  usePageTitle(item.title);
  const others = t.practice.items.filter((p) => p.slug !== item.slug).slice(0, 3);

  return (
    <main id="main" className="page">
      <div className="wrap">
        <p className="crumb"><Link to="/practice">{t.nav.practice}</Link> / {item.title}</p>
        <header className="page__head">
          <h1>{item.title}</h1>
          <p className="page__lead">{item.text}</p>
          <p className="page__tags">{item.tags.join(" · ")}</p>
          <Link to="/contact" className="btn">{t.common.consult}</Link>
        </header>
        <div className="others">
          {others.map((other) => (
            <Link key={other.slug} to={`/practice/${other.slug}`} className="others__card">
              <span className="others__name">{other.title}</span>
              <span className="others__text">{other.text}</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
