import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Reveal from "../components/Reveal.jsx";

export default function Reviews() {
  const { t } = useLang();
  usePageTitle(t.nav.testimonials);
  return (
    <main id="main" className="page">
      <div className="wrap">
        <header className="page__head">
          <p className="page__label">{t.testimonials.eyebrow}</p>
          <h1>{t.testimonials.title}</h1>
        </header>
        <div className="quotes">
          {t.testimonials.items.map((item) => (
            <Reveal key={item.name} className="quote">
              <p className="quote__text">{item.quote}</p>
              <p className="quote__who">{item.name}{item.role ? ` · ${item.role}` : ""}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
