import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { AREAS, areaBySlug } from "../content/practice.js";
import { useLang } from "../hooks/useLang.jsx";

// مؤشر الملف: تلات أسئلة، والميزان بيميل مع الإجابات، وبعدها بيطلع المجال
// والمسار وأول خطوة. الأسئلة عامة، ومكتوب تحت إنها مش رأي قانوني.
export default function Compass() {
  const { t, lang } = useLang();
  const c = t.compass;
  const [picks, setPicks] = useState({});

  const answered = c.questions.filter((q) => picks[q.id]).length;
  const lean = useMemo(
    () =>
      c.questions.reduce((sum, q) => {
        const picked = q.options.find((o) => o.id === picks[q.id]);
        return sum + (picked ? picked.lean : 0);
      }, 0),
    [picks, c.questions]
  );

  const areaSlug = useMemo(() => {
    const first = c.questions[0].options.find((o) => o.id === picks[c.questions[0].id]);
    return first ? first.area : "";
  }, [picks, c.questions]);

  const area = areaSlug ? areaBySlug(areaSlug) : null;
  const routeKey = lean <= -1 ? "settlement" : lean >= 2 ? "court" : "mixed";
  const route = c.routes[routeKey];
  const tilt = Math.max(-11, Math.min(11, lean * 4.5));
  const done = answered === c.questions.length;

  const set = (qid, oid) => setPicks((p) => ({ ...p, [qid]: p[qid] === oid ? "" : oid }));

  return (
    <section className="cmp section" id="compass">
      <div className="container">
        <div className="cmp__head">
          <span className="eyebrow">{c.eyebrow}</span>
          <h2 className="cmp__title">{c.title}</h2>
          <p className="cmp__lead">{c.lead}</p>
        </div>

        <div className="cmp__in">
          <div className="cmp__ask">
            {c.questions.map((q, qi) => (
              <Reveal className="cmp__q" key={q.id} delay={qi * 70}>
                <p className="cmp__prompt">
                  <span className="cmp__num">{String(qi + 1).padStart(2, "0")}</span>
                  {q.prompt}
                </p>
                <div className="cmp__opts">
                  {q.options.map((o) => (
                    <button
                      key={o.id}
                      className={`cmp__opt ${picks[q.id] === o.id ? "is-on" : ""}`}
                      onClick={() => set(q.id, o.id)}
                      aria-pressed={picks[q.id] === o.id}
                    >
                      <span className="cmp__opt-label">{o.label}</span>
                      <span className="cmp__opt-note">{o.note}</span>
                    </button>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>

          <aside className="cmp__beam" aria-live="polite">
            <div className="cmp__scale" style={{ "--tilt": `${tilt}deg` }}>
              <span className="cmp__pan cmp__pan--l">{c.left}</span>
              <svg viewBox="0 0 240 150" className="cmp__svg" aria-hidden="true">
                <g className="cmp__arm">
                  <line x1="30" y1="30" x2="210" y2="30" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="120" cy="30" r="4.5" fill="currentColor" />
                  <line x1="30" y1="30" x2="30" y2="44" stroke="currentColor" strokeWidth="1.2" />
                  <line x1="210" y1="30" x2="210" y2="44" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M8 44 h44 a22 13 0 0 1 -44 0" fill="none" stroke="currentColor" strokeWidth="1.3" />
                  <path d="M188 44 h44 a22 13 0 0 1 -44 0" fill="none" stroke="currentColor" strokeWidth="1.3" />
                </g>
                <line x1="120" y1="26" x2="120" y2="120" stroke="currentColor" strokeWidth="1.6" />
                <path d="M74 140 h92 l-12 -20 h-68 z" fill="none" stroke="currentColor" strokeWidth="1.3" />
              </svg>
              <span className="cmp__pan cmp__pan--r">{c.right}</span>
            </div>

            <p className="cmp__progress">
              {c.progress.replace("{current}", String(Math.min(answered + (done ? 0 : 1), 3))).replace("{total}", "3")}
            </p>
            {done ? null : <p className="cmp__live">{answered === 0 ? c.pending : c.live[lean <= -1 ? "settle" : lean >= 2 ? "court" : "even"]}</p>}

            {done && area ? (
              <div className="cmp__result">
                <span className="cmp__rlabel">{c.resultTitle}</span>
                <dl className="cmp__facts">
                  <div>
                    <dt>{c.areaLabel}</dt>
                    <dd>{area[lang].name}</dd>
                  </div>
                  <div>
                    <dt>{c.routeLabel}</dt>
                    <dd>{route.name}</dd>
                  </div>
                  <div>
                    <dt>{c.timeLabel}</dt>
                    <dd>{area[lang].time}</dd>
                  </div>
                </dl>
                <p className="cmp__route">{route.text}</p>
                <p className="cmp__first"><span>{c.firstLabel}</span> {route.first}</p>
                <p className="cmp__docs-label">{c.docsLabel}</p>
                <ul className="cmp__docs">
                  {area[lang].docs.map((d) => <li key={d}>{d}</li>)}
                </ul>
                <Link className="btn btn--seal" to={`/practice/${area.slug}`}>
                  {c.cta.replace("{area}", area[lang].name)}
                </Link>
              </div>
            ) : null}

            {answered > 0 ? (
              <button className="cmp__reset" onClick={() => setPicks({})}>{c.reset}</button>
            ) : null}
            <p className="cmp__note">{c.hint}</p>
          </aside>
        </div>
        <p className="cmp__note cmp__note--wide">{c.note}</p>
      </div>
    </section>
  );
}
