import { Link } from "react-router-dom";
import Parallax from "../motion/Parallax.jsx";
import Reveal from "../components/Reveal.jsx";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";

export default function Firm() {
  const { t, lang } = useLang();
  const p = t.pages.firm;
  const c = t.firm;
  usePageTitle(p.title);

  return (
    <div className="inner">
      <header className="inner__head container">
        <span className="eyebrow">{c.eyebrow}</span>
        <h1>{p.title}</h1>
        <p>{p.lead}</p>
      </header>

      <div className="container clinic__hero">
        <Parallax shift={90} className="clinic__par">
          <img src={SCENES.library} alt="" />
        </Parallax>
      </div>

      <div className="container clinic__note">
        <h2>{c.title}</h2>
        <p>{c.text}</p>
        <blockquote className="firm__quote">
          “{c.quote}”
          <cite>{c.quoteBy}</cite>
        </blockquote>
      </div>

      <div className="container">
        <ul className="firm__values">
          {c.values.map((v, i) => (
            <Reveal as="li" key={v.t} delay={i * 80}>
              <h3>{v.t}</h3>
              <p>{v.d}</p>
            </Reveal>
          ))}
        </ul>
        <div className="clinic__grid">
          <img src={SCENES.meeting} alt="" loading="lazy" />
          <img src={SCENES.desk} alt="" loading="lazy" />
          <img src={SCENES.lawbook} alt="" loading="lazy" />
        </div>
        <div className="firm__cta">
          <a className="btn btn--seal" href={site.contact.whatsapp} target="_blank" rel="noreferrer">{t.hero.cta}</a>
          <Link className="morelink" to="/contact"><i />{t.nav.contact}</Link>
        </div>
      </div>
    </div>
  );
}
