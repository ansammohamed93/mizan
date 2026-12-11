import Reveal from "../components/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";

// مسار الملف: خمس مراحل، خط بيتحرك مع السكرول.
export default function FilePath() {
  const { t } = useLang();
  const c = t.path;
  return (
    <section className="path section">
      <div className="container">
        <span className="eyebrow">{c.eyebrow}</span>
        <h2 className="path__title">{c.title}</h2>
        <p className="path__lead">{c.lead}</p>
        <ol className="path__list">
          {c.stages.map((s, i) => (
            <Reveal as="li" className="path__item" key={s.t} delay={i * 90}>
              <span className="path__num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
