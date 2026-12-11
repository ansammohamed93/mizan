import Parallax from "../motion/Parallax.jsx";
import Reveal from "../components/Reveal.jsx";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";

// المكتب: صورة المكتبة بتتحرك، والنص والقيم على اليمين.
export default function FirmBand() {
  const { t } = useLang();
  const c = t.firm;
  return (
    <section className="feat">
      <div className="feat__media">
        <Parallax shift={120} className="feat__par">
          <img src={SCENES.library} alt="" loading="lazy" decoding="async" />
        </Parallax>
      </div>
      <div className="feat__copy">
        <span className="eyebrow eyebrow--light">{c.eyebrow}</span>
        <h2>{c.title}</h2>
        <p>{c.text}</p>
        <ul className="feat__values">
          {c.values.map((v) => (
            <Reveal as="li" key={v.t} y={22}>
              <strong>{v.t}</strong>
              <span>{v.d}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
