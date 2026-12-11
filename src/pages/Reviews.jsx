import Reveal from "../components/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Reviews() {
  const { t } = useLang();
  const p = t.pages.reviews;
  const c = t.reviews;
  usePageTitle(p.title);

  return (
    <div className="inner">
      <header className="inner__head container">
        <span className="eyebrow">{c.eyebrow}</span>
        <h1>{p.title}</h1>
        <p>{p.lead}</p>
      </header>
      <div className="container">
        <ul className="rev__list rev__list--page">
          {c.items.map((r, i) => (
            <Reveal as="li" className="rev__item" key={r.n} delay={i * 80}>
              <blockquote>“{r.q}”</blockquote>
              <footer>
                <span className="rev__n">{r.n}</span>
                <span className="rev__role">{r.r}</span>
              </footer>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  );
}
