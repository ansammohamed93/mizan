import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { AREAS } from "../content/practice.js";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";

// أول سكشن تحت النافبار: مجالات العمل، بيتسحب بالعرض.
export default function PracticeRail() {
  const { t, lang } = useLang();
  const c = t.practice;
  return (
    <section className="rail section" id="practice">
      <div className="container rail__head">
        <div>
          <span className="eyebrow">{c.eyebrow}</span>
          <h2 className="rail__title">{c.title}</h2>
        </div>
        <p className="rail__lead">{c.lead}</p>
      </div>

      <div className="rail__track">
        {AREAS.map((item, i) => {
          const copy = item[lang];
          return (
            <Reveal className="card" key={item.id} delay={i * 60}>
              <Link to={`/practice/${item.slug}`} className="card__link">
                <figure className="card__media">
                  <img src={SCENES[item.photo.replace("img/", "").replace(".jpg", "")] || `${import.meta.env.BASE_URL}${item.photo}`} alt="" loading="lazy" decoding="async" />
                </figure>
                <div className="card__body">
                  <h3 className="card__name">{copy.name}</h3>
                  <p className="card__blurb">{copy.blurb}</p>
                  <span className="card__tags">{copy.tags.slice(0, 2).join(" · ")}</span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>

      <div className="container">
        <Link className="morelink" to="/practice"><i />{c.all}</Link>
      </div>
    </section>
  );
}
