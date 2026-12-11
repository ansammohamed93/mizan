import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { AREAS } from "../content/practice.js";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Practice() {
  const { t, lang } = useLang();
  const p = t.pages.practice;
  usePageTitle(p.title);

  return (
    <div className="inner">
      <header className="inner__head container">
        <span className="eyebrow">{t.practice.eyebrow}</span>
        <h1>{p.title}</h1>
        <p>{p.lead}</p>
      </header>

      <div className="container">
        <ul className="group__list">
          {AREAS.map((item, i) => (
            <Reveal as="li" key={item.id} delay={i * 60}>
              <Link className="row" to={`/practice/${item.slug}`}>
                <img src={`${import.meta.env.BASE_URL}${item.photo}`} alt="" loading="lazy" />
                <span className="row__name">{item[lang].name}</span>
                <span className="row__blurb">{item[lang].blurb}</span>
                <span className="row__meta">{item[lang].time}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  );
}
