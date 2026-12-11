import { Link, useParams } from "react-router-dom";
import { AREAS, areaBySlug } from "../content/practice.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";

export default function Area() {
  const { slug } = useParams();
  const { t, lang } = useLang();
  const item = areaBySlug(slug);
  const c = t.area;
  usePageTitle(item ? item[lang].name : t.pages.practice.title);

  if (!item) {
    return (
      <div className="inner container">
        <h1>{t.pages.practice.title}</h1>
        <Link className="morelink" to="/practice"><i />{c.all}</Link>
      </div>
    );
  }

  const copy = item[lang];
  const idx = AREAS.findIndex((x) => x.id === item.id);
  const next = AREAS[(idx + 1) % AREAS.length];

  return (
    <article className="dish">
      <div className="dish__hero">
        <img src={`${import.meta.env.BASE_URL}${item.photo}`} alt="" />
        <div className="dish__head container">
          <span className="eyebrow eyebrow--light">{t.practice.eyebrow}</span>
          <h1>{copy.name}</h1>
          <p>{copy.blurb}</p>
        </div>
      </div>

      <div className="container dish__body">
        <dl className="dish__facts">
          <div><dt>{c.route}</dt><dd>{copy.route}</dd></div>
          <div><dt>{c.time}</dt><dd>{copy.time}</dd></div>
          <div>
            <dt>{c.docs}</dt>
            <dd>
              <ul className="dish__docs">
                {copy.docs.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </dd>
          </div>
        </dl>

        <div className="dish__text">
          {copy.text.map((para) => <p key={para}>{para}</p>)}
          <ul className="dish__tags">
            {copy.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <a className="btn btn--seal" href={site.contact.whatsapp} target="_blank" rel="noreferrer">
            {c.cta.replace("{area}", copy.name)}
          </a>
        </div>
      </div>

      <div className="container dish__foot">
        <Link className="morelink" to={`/practice/${next.slug}`}><i />{c.next}: {next[lang].name}</Link>
        <Link className="morelink" to="/practice"><i />{c.all}</Link>
      </div>
    </article>
  );
}
